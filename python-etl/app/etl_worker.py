# ETL worker skeleton - replace with real AWS integration
import json
from typing import Dict

def validate_record(record: Dict) -> bool:
    required = ["sensor_id", "ts", "value"]
    return all(k in record for k in required)

def process_record(record: Dict):
    if not validate_record(record):
        print("Invalid record:", record)
        return
    # transform & write to downstream store (S3/DynamoDB)
    print("Processed:", record)

if __name__ == "__main__":
    # demo run
    sample = {"sensor_id":"s1","ts":123456789,"value":42}
    process_record(sample)
