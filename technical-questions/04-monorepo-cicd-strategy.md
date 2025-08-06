# Monorepo and CI/CD Strategy

**Scenario:**  
Your team uses a monorepo for a TypeScript-based frontend (React) and serverless backend (Node.js on AWS Lambda).

---

## How would you structure the CI/CD pipeline to optimize builds and deployments for each side independently?

### 1. Monorepo Structure

- **Separate Packages/Directories:**  
  Organizing frontend and backend into distinct directories provides clear separation of concerns, enables independent versioning, and allows for targeted build/deployment processes. This structure prevents unnecessary builds when changes only affect one side of the application.  
  *How to implement:*
  ```
  project-root/
  ├── apps/
  │   ├── frontend/          # React application
  │   │   ├── src/
  │   │   ├── package.json
  │   │   └── tsconfig.json
  │   └── backend/           # Lambda functions
  │       ├── src/
  │       ├── package.json
  │       └── tsconfig.json
  ├── packages/
  │   └── shared/            # Shared utilities and types
  │       ├── src/
  │       ├── package.json
  │       └── tsconfig.json
  ├── package.json           # Root workspace configuration
  └── tsconfig.base.json     # Shared TypeScript config
  ```

- **Shared Code:**  
  Centralizing common utilities, types, and business logic prevents code duplication and ensures consistency across frontend and backend. This is especially important for TypeScript interfaces, validation schemas, and utility functions that both sides need to use.  
  *How to implement:* Create a `packages/shared` directory with:
  ```typescript
  // packages/shared/src/types/api.ts
  export interface LeadData {
    name: string;
    email: string;
    phone?: string;
  }
  
  // packages/shared/src/utils/validation.ts
  export const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  ```

### 2. Dependency Management

- **Workspace Tools:**  
  Workspace tools enable efficient dependency management across multiple packages, reduce duplicate installations, and ensure version consistency. They also enable linking local packages without publishing to npm, which is crucial for shared code consumption.  
  *How to implement with Yarn Workspaces:*
  ```json
  // Root package.json
  {
    "name": "contact-app-monorepo",
    "private": true,
    "workspaces": [
      "apps/*",
      "packages/*"
    ],
    "devDependencies": {
      "typescript": "^5.0.0",
      "@types/node": "^18.0.0"
    }
  }
  ```
  
  *Frontend package.json:*
  ```json
  {
    "name": "@contact-app/frontend",
    "dependencies": {
      "react": "^18.0.0",
      "@contact-app/shared": "workspace:*"
    }
  }
  ```
  
  *Backend package.json:*
  ```json
  {
    "name": "@contact-app/backend",
    "dependencies": {
      "aws-lambda": "^1.0.0",
      "@contact-app/shared": "workspace:*"
    }
  }
  ```

### 3. CI/CD Pipeline Design

- **Change Detection:**  
  Change detection prevents unnecessary builds and deployments by analyzing git diffs to determine which packages have been modified. This dramatically reduces build times and deployment frequency, especially important in large monorepos where most changes only affect a small subset of packages.  
  *How to implement with GitHub Actions:*
  ```yaml
  # .github/workflows/ci.yml
  name: CI/CD Pipeline
  on: [push, pull_request]
  
  jobs:
    detect-changes:
      runs-on: ubuntu-latest
      outputs:
        frontend: ${{ steps.changes.outputs.frontend }}
        backend: ${{ steps.changes.outputs.backend }}
        shared: ${{ steps.changes.outputs.shared }}
      steps:
        - uses: actions/checkout@v3
        - uses: dorny/paths-filter@v2
          id: changes
          with:
            filters: |
              frontend:
                - 'apps/frontend/**'
              backend:
                - 'apps/backend/**'
              shared:
                - 'packages/shared/**'
  ```

- **Parallel Jobs:**  
  Running frontend and backend pipelines in parallel reduces overall CI/CD time and provides faster feedback to developers. This is particularly effective when changes affect both sides, as independent builds can run simultaneously.  
  *How to implement:*
  ```yaml
  # .github/workflows/ci.yml (continued)
  frontend-pipeline:
    needs: detect-changes
    if: needs.detect-changes.outputs.frontend == 'true' || needs.detect-changes.outputs.shared == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'yarn'
      - run: yarn install --frozen-lockfile
      - run: yarn workspace @contact-app/frontend build
      - run: yarn workspace @contact-app/frontend test
  
  backend-pipeline:
    needs: detect-changes
    if: needs.detect-changes.outputs.backend == 'true' || needs.detect-changes.outputs.shared == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'yarn'
      - run: yarn install --frozen-lockfile
      - run: yarn workspace @contact-app/backend build
      - run: yarn workspace @contact-app/backend test
  ```

- **Caching:**  
  Caching dependencies and build artifacts significantly reduces CI/CD execution time by reusing previously computed results. This is especially beneficial for node_modules and TypeScript compilation outputs.  
  *How to implement:*
  ```yaml
  - name: Cache dependencies
    uses: actions/cache@v3
    with:
      path: |
        node_modules
        apps/*/node_modules
        packages/*/node_modules
      key: ${{ runner.os }}-yarn-${{ hashFiles('yarn.lock') }}
      restore-keys: |
        ${{ runner.os }}-yarn-
  
  - name: Cache TypeScript builds
    uses: actions/cache@v3
    with:
      path: |
        apps/*/dist
        packages/*/dist
        apps/*/tsconfig.tsbuildinfo
        packages/*/tsconfig.tsbuildinfo
      key: ${{ runner.os }}-tsc-${{ hashFiles('apps/*/src/**/*.ts', 'packages/*/src/**/*.ts') }}
  ```

### 4. Frontend Pipeline

- **Build & Test:**  
  The frontend pipeline ensures code quality through linting (code style), type-checking (TypeScript errors), testing (functionality), and building (production readiness). Each step catches different types of issues before deployment.  
  *How to implement:*
  ```yaml
  frontend-build:
    steps:
      - name: Lint Frontend
        run: yarn workspace @contact-app/frontend lint
      - name: Type Check
        run: yarn workspace @contact-app/frontend type-check
      - name: Run Tests
        run: yarn workspace @contact-app/frontend test --coverage
      - name: Build for Production
        run: yarn workspace @contact-app/frontend build
        env:
          REACT_APP_API_URL: ${{ secrets.API_URL }}
  ```
  
  *Package.json scripts:*
  ```json
  {
    "scripts": {
      "lint": "eslint src --ext .ts,.tsx",
      "type-check": "tsc --noEmit",
      "test": "jest",
      "build": "react-scripts build"
    }
  }
  ```

- **Deploy:**  
  Frontend deployment should only occur when frontend or shared code changes to avoid unnecessary deployments. Static hosting platforms like S3+CloudFront provide fast, scalable hosting for React applications.  
  *How to implement:*
  ```yaml
  frontend-deploy:
    needs: [detect-changes, frontend-build]
    if: needs.detect-changes.outputs.frontend == 'true' || needs.detect-changes.outputs.shared == 'true'
    steps:
      - name: Deploy to S3
        run: |
          aws s3 sync apps/frontend/build/ s3://${{ secrets.S3_BUCKET }} --delete
          aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          AWS_REGION: us-east-1
  ```

### 5. Backend Pipeline

- **Build & Test:**  
  The backend pipeline ensures Lambda functions are properly compiled, tested, and packaged. TypeScript compilation catches type errors, while testing verifies business logic and AWS SDK integrations.  
  *How to implement:*
  ```yaml
  backend-build:
    steps:
      - name: Lint Backend
        run: yarn workspace @contact-app/backend lint
      - name: Type Check
        run: yarn workspace @contact-app/backend type-check
      - name: Run Tests
        run: yarn workspace @contact-app/backend test --coverage
      - name: Build Lambda Functions
        run: yarn workspace @contact-app/backend build
  ```
  
  *Build script using esbuild for Lambda optimization:*
  ```typescript
  // apps/backend/build.js
  const esbuild = require('esbuild');
  
  esbuild.build({
    entryPoints: ['src/handlers/*.ts'],
    bundle: true,
    platform: 'node',
    target: 'node18',
    outdir: 'dist',
    external: ['aws-sdk'],
    minify: true,
    sourcemap: true,
  });
  ```

- **Deploy:**  
  Backend deployment should use Infrastructure as Code (IaC) tools to manage Lambda functions, API Gateway, and related AWS resources. Deploy only when backend or shared code changes to minimize deployment frequency and potential issues.  
  *How to implement with AWS SAM:*
  ```yaml
  backend-deploy:
    needs: [detect-changes, backend-build]
    if: needs.detect-changes.outputs.backend == 'true' || needs.detect-changes.outputs.shared == 'true'
    steps:
      - name: Deploy with SAM
        run: |
          sam build --template apps/backend/template.yaml
          sam deploy --no-confirm-changeset --no-fail-on-empty-changeset
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
  ```
  
  *SAM template example:*
  ```yaml
  # apps/backend/template.yaml
  AWSTemplateFormatVersion: '2010-09-09'
  Transform: AWS::Serverless-2016-10-31
  
  Resources:
    ContactFormFunction:
      Type: AWS::Serverless::Function
      Properties:
        CodeUri: dist/
        Handler: contactForm.handler
        Runtime: nodejs18.x
        Events:
          ContactFormApi:
            Type: Api
            Properties:
              Path: /contact
              Method: post
  ```

### 6. Pull Request Workflow

- **Preview Environments:**  
  Preview environments allow stakeholders to test changes in isolation before merging, reducing the risk of bugs reaching production. They're especially valuable for frontend changes where visual testing is important.  
  *How to implement:*
  ```yaml
  preview-deployment:
    if: github.event_name == 'pull_request'
    steps:
      - name: Deploy Preview Frontend
        run: |
          # Build with PR-specific environment
          REACT_APP_API_URL=https://api-pr-${{ github.event.number }}.example.com yarn workspace @contact-app/frontend build
          
          # Deploy to PR-specific S3 prefix
          aws s3 sync apps/frontend/build/ s3://${{ secrets.PREVIEW_BUCKET }}/pr-${{ github.event.number }}/ --delete
          
          # Comment on PR with preview URL
          gh pr comment ${{ github.event.number }} --body "Preview: https://pr-${{ github.event.number }}.preview.example.com"
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
  ```

- **Automated Checks:**  
  Automated checks prevent problematic code from being merged and maintain code quality standards. They should be comprehensive but fast to provide quick feedback.  
  *How to implement:*
  ```yaml
  pr-checks:
    name: Pull Request Checks
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: yarn install --frozen-lockfile
      - name: Lint all packages
        run: yarn workspaces run lint
      - name: Type check all packages
        run: yarn workspaces run type-check
      - name: Run all tests
        run: yarn workspaces run test
      - name: Check for security vulnerabilities
        run: yarn audit
  ```

### 7. Monitoring & Rollback

- **Deployment Monitoring:**  
  Monitoring deployment health ensures issues are detected quickly and can be addressed before affecting users. This includes both infrastructure metrics and application-level health checks.  
  *How to implement:*
  ```yaml
  post-deployment-monitoring:
    needs: [frontend-deploy, backend-deploy]
    steps:
      - name: Run Health Checks
        run: |
          # Frontend health check
          curl -f https://app.example.com/health || exit 1
          
          # Backend health check
          curl -f https://api.example.com/health || exit 1
          
          # Wait for metrics to populate
          sleep 60
          
          # Check CloudWatch metrics
          aws cloudwatch get-metric-statistics \
            --namespace AWS/Lambda \
            --metric-name Errors \
            --dimensions Name=FunctionName,Value=ContactFormFunction \
            --start-time $(date -u -d '5 minutes ago' +%Y-%m-%dT%H:%M:%S) \
            --end-time $(date -u +%Y-%m-%dT%H:%M:%S) \
            --period 300 \
            --statistics Sum \
            --query 'Datapoints[0].Sum' \
            --output text | grep -q "^0$" || exit 1
  ```

- **Rollback Mechanisms:**  
  Quick rollback capabilities minimize downtime when issues are detected in production. Different strategies work better for frontend vs. backend deployments.  
  *How to implement:*
  ```yaml
  rollback-frontend:
    when: manual
    steps:
      - name: Rollback Frontend
        run: |
          # Get previous successful deployment
          PREVIOUS_VERSION=$(git log --oneline -n 10 | grep "deploy: frontend" | head -2 | tail -1 | cut -d' ' -f1)
          
          # Checkout previous version
          git checkout $PREVIOUS_VERSION -- apps/frontend/
          
          # Rebuild and deploy
          yarn workspace @contact-app/frontend build
          aws s3 sync apps/frontend/build/ s3://${{ secrets.S3_BUCKET }} --delete
          aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
  
  rollback-backend:
    when: manual
    steps:
      - name: Rollback Backend
        run: |
          # Use AWS SAM to rollback to previous stack version
          aws cloudformation describe-stack-events --stack-name contact-app-backend \
            --query 'StackEvents[?ResourceStatus==`UPDATE_COMPLETE`][0].Timestamp' \
            --output text > last_successful_deployment.txt
          
          # Alternatively, use blue/green deployment with alias switching
          aws lambda update-alias \
            --function-name ContactFormFunction \
            --name LIVE \
            --function-version $PREVIOUS_VERSION
  ```

### 8. Advanced Optimizations

- **Incremental Builds:**  
  Tools like Turborepo or Nx provide sophisticated caching and incremental building that can dramatically reduce CI/CD times in large monorepos by only rebuilding what's actually changed.  
  *How to implement with Turborepo:*
  ```json
  // turbo.json
  {
    "pipeline": {
      "build": {
        "dependsOn": ["^build"],
        "outputs": ["dist/**"]
      },
      "test": {
        "dependsOn": ["build"]
      },
      "lint": {},
      "type-check": {
        "dependsOn": ["^build"]
      }
    }
  }
  ```

- **Matrix Builds:**  
  Test across multiple Node.js versions or environments to ensure compatibility and catch environment-specific issues.  
  *How to implement:*
  ```yaml
  test-matrix:
    strategy:
      matrix:
        node-version: [16, 18, 20]
        environment: [development, staging]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
      - run: yarn test
        env:
          NODE_ENV: ${{ matrix.environment }}
  ```