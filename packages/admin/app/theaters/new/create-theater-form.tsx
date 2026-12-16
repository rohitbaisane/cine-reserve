"use client";

import { Alert, Button, Card, Form, Input, Space } from "antd";
import type { FormInstance } from "antd";
import { useState } from "react";
import { createTheaterAction } from "../actions";
import type { CreateTheaterState, FieldErrors } from "@/lib/theaters";

function applyFieldErrors(form: FormInstance, fieldErrors?: FieldErrors) {
  if (!fieldErrors) return;
  const fields = Object.entries(fieldErrors).flatMap(([name, errors]) =>
    errors?.length ? [{ name, errors }] : [],
  );
  if (fields.length) form.setFields(fields);
}

type TheaterValues = {
  name: string;
  city: string;
  address: string;
};

export function CreateTheaterForm() {
  const [form] = Form.useForm<TheaterValues>();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFinish(values: TheaterValues) {
    setSubmitting(true);
    setError(null);
    const formData = new FormData();
    formData.set("name", values.name);
    formData.set("city", values.city);
    formData.set("address", values.address);

    try {
      const result: CreateTheaterState = await createTheaterAction({}, formData);
      setError(result.error ?? null);
      applyFieldErrors(form, result.fieldErrors);
    } catch (caught) {
      if (caught && typeof caught === "object" && "digest" in caught) throw caught;
      setError("The theater could not be created.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Add a theater" style={{ maxWidth: 640 }}>
      <Form form={form} layout="vertical" requiredMark onFinish={onFinish}>
        {error ? <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} /> : null}
        <Form.Item name="name" label="Name" rules={[{ required: true, whitespace: true, message: "Enter a name." }]}>
          <Input />
        </Form.Item>
        <Form.Item name="city" label="City" rules={[{ required: true, whitespace: true, message: "Enter a city." }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="address"
          label="Address"
          rules={[{ required: true, whitespace: true, message: "Enter an address." }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={submitting}>
              Save theater
            </Button>
            <Button href="/theaters" disabled={submitting}>
              Cancel
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
