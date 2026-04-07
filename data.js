const portfolioData = {
  "hero": {
    "name": "Andre Trentin Seyfert",
    "title": "Data Engineer",
    "subtitle": "Building modern data infrastructure — CDC pipelines, lakehouses, and real-time analytics.",
    "github_url": "https://github.com/AndreSeyfertFaria"
  },
  "stack": [
    {
      "category": "Ingestion & Streaming",
      "items": ["Apache Kafka", "Debezium", "Kafka Connect"]
    },
    {
      "category": "Storage & Lakehouse",
      "items": ["Apache Iceberg", "Delta Lake", "LocalStack S3", "Parquet"]
    },
    {
      "category": "Query Engine",
      "items": ["Trino", "Apache Hive Metastore"]
    },
    {
      "category": "Transformation",
      "items": ["dbt (data build tool)", "SQL"]
    },
    {
      "category": "Orchestration",
      "items": ["Apache Airflow"]
    },
    {
      "category": "Infrastructure",
      "items": ["Terraform", "Docker", "Docker Compose"]
    },
    {
      "category": "Monitoring & Quality",
      "items": ["Elementary", "dbt tests"]
    },
    {
      "category": "Visualization",
      "items": ["Apache Superset", "Streamlit"]
    },
    {
      "category": "Languages",
      "items": ["Python", "SQL"]
    }
  ],
  "projects": [
    {
      "status": "Live",
      "status_class": "status-live",
      "title": "On-Premise Logistics Lakehouse",
      "description": "End-to-end data lakehouse simulating a real-time logistics operation. PostgreSQL CDC via Debezium → Kafka → S3 → Trino. Full dbt transformation pipeline (staging → silver → gold) with incremental materializations, data quality via Elementary, and analytical dashboards on Apache Superset.",
      "technologies": ["PostgreSQL", "Debezium", "Kafka", "LocalStack S3", "Trino", "dbt", "Elementary", "Superset", "Terraform", "Docker"],
      "github_url": "https://github.com/AndreSeyfertFaria/onpremise-lakehouse",
      "details_url": "https://github.com/AndreSeyfertFaria/onpremise-lakehouse#readme",
      "is_placeholder": false
    },
    {
      "status": "Coming Soon",
      "status_class": "status-coming",
      "title": "Next Project",
      "description": "More projects coming soon.",
      "technologies": ["..."],
      "github_url": "#",
      "details_url": "#",
      "is_placeholder": true
    }
  ],
  "contact": {
    "linkedin_url": "https://linkedin.com/in/andre-seyfert-faria",
    "github_url": "https://github.com/AndreSeyfertFaria",
    "email": "andreseyfertfaria@gmail.com",
    "copyright_year": "2026",
    "copyright_name": "Andre Trentin Seyfert"
  }
};
