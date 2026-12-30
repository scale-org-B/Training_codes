resource "aws_s3_bucket" "demo_bucket" {
  bucket = var.bucket_name

  tags = {
    Name        = var.bucket_name
    Environment = "Demo"
    Owner       = "Monika"
  }
}

# Enable versioning (optional, production-style)
resource "aws_s3_bucket_versioning" "demo_bucket_versioning" {
  bucket = aws_s3_bucket.demo_bucket.id
  versioning_configuration {
    status = "Enabled"
  }
}

# Data Source: Fetch current AWS caller identity (account info)
data "aws_caller_identity" "current" {}

# Data Source: Fetch current AWS region
data "aws_region" "current" {}
