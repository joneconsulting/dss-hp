#!/bin/bash

# ===========================================
# DataSpider Servista Website Deploy Script
# AWS S3 + CloudFront Deployment
# ===========================================

set -e

# Configuration - Update these values
BUCKET_NAME="dataspider-servista-website"
DISTRIBUTION_ID="YOUR_CLOUDFRONT_DISTRIBUTION_ID"  # Update with your CloudFront Distribution ID
AWS_REGION="ap-northeast-2"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}  DataSpider Servista Deploy Script${NC}"
echo -e "${YELLOW}=========================================${NC}"
echo ""

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}Error: AWS CLI is not installed${NC}"
    echo "Please install AWS CLI: https://aws.amazon.com/cli/"
    exit 1
fi

# Check AWS credentials
echo -e "${YELLOW}[1/5] Checking AWS credentials...${NC}"
if ! aws sts get-caller-identity &> /dev/null; then
    echo -e "${RED}Error: AWS credentials not configured${NC}"
    echo "Run 'aws configure' to set up your credentials"
    exit 1
fi
echo -e "${GREEN}✓ AWS credentials valid${NC}"

# Build the project
echo ""
echo -e "${YELLOW}[2/5] Building production bundle...${NC}"
npm run build
echo -e "${GREEN}✓ Build complete${NC}"

# Upload to S3
echo ""
echo -e "${YELLOW}[3/5] Uploading to S3...${NC}"
aws s3 sync build/ s3://$BUCKET_NAME \
    --delete \
    --region $AWS_REGION \
    --cache-control "max-age=31536000" \
    --exclude "index.html" \
    --exclude "*.json"

# Upload index.html and JSON files with no cache
aws s3 cp build/index.html s3://$BUCKET_NAME/index.html \
    --region $AWS_REGION \
    --cache-control "no-cache, no-store, must-revalidate"

if [ -f build/manifest.json ]; then
    aws s3 cp build/manifest.json s3://$BUCKET_NAME/manifest.json \
        --region $AWS_REGION \
        --cache-control "no-cache"
fi

echo -e "${GREEN}✓ Upload complete${NC}"

# Invalidate CloudFront cache (if distribution ID is set)
echo ""
echo -e "${YELLOW}[4/5] Invalidating CloudFront cache...${NC}"
if [ "$DISTRIBUTION_ID" != "YOUR_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    INVALIDATION_ID=$(aws cloudfront create-invalidation \
        --distribution-id $DISTRIBUTION_ID \
        --paths "/*" \
        --query 'Invalidation.Id' \
        --output text)
    echo -e "${GREEN}✓ Cache invalidation started: $INVALIDATION_ID${NC}"
else
    echo -e "${YELLOW}⚠ Skipping CloudFront invalidation (Distribution ID not set)${NC}"
    echo "  Update DISTRIBUTION_ID in this script to enable cache invalidation"
fi

# Done
echo ""
echo -e "${YELLOW}[5/5] Deployment complete!${NC}"
echo ""
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}  Deployment Successful!${NC}"
echo -e "${GREEN}=========================================${NC}"
echo ""
echo "S3 Website URL:"
echo "  http://$BUCKET_NAME.s3-website.$AWS_REGION.amazonaws.com"
echo ""
if [ "$DISTRIBUTION_ID" != "YOUR_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "CloudFront URL:"
    echo "  https://$(aws cloudfront get-distribution --id $DISTRIBUTION_ID --query 'Distribution.DomainName' --output text)"
fi
echo ""
