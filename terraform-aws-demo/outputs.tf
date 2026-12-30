output "bucket_name" {
  description = "The name of the created S3 bucket"
  value       = aws_s3_bucket.demo_bucket.bucket
}

output "account_id" {
  description = "AWS Account ID from data source"
  value       = data.aws_caller_identity.current.account_id
}

output "region" {
  description = "AWS Region from data source"
  value       = data.aws_region.current.name
}
