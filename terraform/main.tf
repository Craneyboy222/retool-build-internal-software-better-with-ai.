provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "internal_tools_bucket" {
  bucket = "internal-tools-backup-${terraform.workspace}"
  acl    = "private"
}

resource "aws_rds_cluster" "tools_db" {
  cluster_identifier = "tools-db"
  engine             = "aurora"
  master_username    = "root"
  master_password    = "${var.db_password}"
  backup_retention_period = 5
}

resource "aws_eks_cluster" "internal_tools" {
  name     = "internal-tools-cluster"
  role_arn = aws_iam_role.eks_cluster_role.arn
  vpc_config {
    subnet_ids = aws_subnet.eks[*].id
  }
}