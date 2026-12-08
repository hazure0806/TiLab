import json
import os

import boto3

ses = boto3.client("sesv2")


def lambda_handler(event, context):
    # リクエストからデータを取得
    name = event.get("name")
    email = event.get("email")
    comment = event.get("comment")

    body = f"Name: {name}\nEmail: {email}\n\nComment:\n{comment}"

    # メール送信(Amazon SES)
    try:
        ses.send_email(
            FromEmailAddress=os.environ["FROM_MAIL_ADDRESS"],
            Destination={"ToAddresses": [os.environ["TO_MAIL_ADDRESS"]]},
            Content={
                "Simple": {
                    "Subject": {"Data": f"Contact Form Submission from {name}", "Charset": "UTF-8"},
                    "Body": {"Text": {"Data": body, "Charset": "UTF-8"}},
                }
            },
        )

        return {
            "statusCode": 200,
            "body": json.dumps({"message": "Email sent successfully"}),
        }
    except Exception as e:
        print(f"Error sending email: {e}")
        return {
            "statusCode": 500,
            "body": json.dumps({"message": "Failed to send email"}),
        }
