terraform {
  required_version = ">= 1.1.0"
}

provider "aws" {
  region = var.region
}

variable "region" {
  type = string
  default = "us-east-1"
}

resource "aws_vpc" "example" {
  cidr_block = "10.0.0.0/16"
  tags = { Name = "smartcity-vpc" }
}
