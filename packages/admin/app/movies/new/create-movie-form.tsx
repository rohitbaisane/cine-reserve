"use client";

import { useState } from "react";
import { Alert, Button, Card, Col, DatePicker, Form, Input, InputNumber, Row, Select, Space, Upload } from "antd";
import type { FormInstance, UploadFile } from "antd";
import type { Dayjs } from "dayjs";
import { createMovieAction, createPosterUpload } from "../actions";
import type { CreateMovieState, FieldErrors } from "@/lib/movies";
import { POSTER_ACCEPT, posterFileError } from "@/lib/poster";

function applyFieldErrors(form: FormInstance, fieldErrors?: FieldErrors) {
  if (!fieldErrors) return;
  const fields = Object.entries(fieldErrors).flatMap(([name, errors]) => {
    if (!errors?.length) return [];
    return [{ name: name === "poster_url" ? "poster" : name, errors }];
  });
  if (fields.length) form.setFields(fields);
}

type MovieValues = {
  title: string;
  description?: string;
  release_date: Dayjs;
  runtime_mins: number;
  languages: string[];
};

export function CreateMovieForm() {
  const [form] = Form.useForm<MovieValues>();
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploadedKey, setUploadedKey] = useState<{ file: File; key: string } | null>(null);
  const busy = submitting || uploading;

  async function onFinish(values: MovieValues) {
    if (busy) return;
    setError(null);
    const posterFile = fileList[0]?.originFileObj;
    let posterKey: string | undefined;

    if (posterFile) {
      const problem = posterFileError(posterFile);
      if (problem) {
        setUploadError(problem);
        return;
      }

      posterKey = uploadedKey?.file === posterFile ? uploadedKey.key : undefined;
      if (!posterKey) {
        setUploading(true);
        setUploadError(null);
        try {
          const presign = await createPosterUpload({
            contentType: posterFile.type,
            contentLength: posterFile.size,
          });
          if (!presign.ok) {
            setUploadError(presign.error);
            return;
          }

          const body = new FormData();
          for (const [name, value] of Object.entries(presign.fields)) {
            body.append(name, value);
          }
          body.append("file", posterFile);

          const uploaded = await fetch(presign.url, { method: "POST", body });
          if (!uploaded.ok) {
            setUploadError("The poster could not be uploaded.");
            return;
          }

          posterKey = presign.key;
          setUploadedKey({ file: posterFile, key: presign.key });
        } catch {
          setUploadError("The poster could not be uploaded.");
          return;
        } finally {
          setUploading(false);
        }
      }
    }

    setSubmitting(true);
    const formData = new FormData();
    formData.set("title", values.title);
    formData.set("description", values.description ?? "");
    formData.set("release_date", values.release_date.format("YYYY-MM-DD"));
    formData.set("runtime_mins", String(values.runtime_mins));
    formData.set("languages", values.languages.join(", "));
    if (posterKey) formData.set("poster_key", posterKey);

    try {
      const result: CreateMovieState = await createMovieAction({}, formData);
      setError(result.error ?? null);
      applyFieldErrors(form, result.fieldErrors);
    } catch (caught) {
      if (caught && typeof caught === "object" && "digest" in caught) throw caught;
      setError("The movie could not be created.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Add a movie" style={{ maxWidth: 720 }}>
      <Form
        form={form}
        layout="vertical"
        requiredMark
        onFinish={onFinish}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          const target = event.target;
          if (!(target instanceof HTMLElement)) return;
          if (target.closest(".ant-picker, .ant-select, .ant-input-number")) {
            event.preventDefault();
          }
        }}
      >
        {error ? <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} /> : null}
        <Form.Item name="title" label="Title" rules={[{ required: true, whitespace: true, message: "Enter a title." }]}>
          <Input />
        </Form.Item>
        <Form.Item name="description" label="Description">
          <Input.TextArea rows={3} maxLength={200} showCount />
        </Form.Item>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="release_date"
              label="Release date"
              rules={[{ required: true, message: "Choose a release date." }]}
            >
              <DatePicker style={{ width: "100%" }} format="D MMM YYYY" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="runtime_mins"
              label="Runtime (minutes)"
              rules={[{ required: true, message: "Enter the runtime." }]}
            >
              <InputNumber min={1} precision={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          name="languages"
          label="Languages"
          extra="Type a language and press Enter. A comma also adds one."
          rules={[{ required: true, type: "array", min: 1, message: "Enter at least one language." }]}
        >
          <Select mode="tags" tokenSeparators={[","]} placeholder="English, Hindi" />
        </Form.Item>
        <Form.Item
          name="poster"
          label="Poster"
          extra="JPEG, PNG, or WebP. Up to 5 MB."
          validateStatus={uploadError ? "error" : undefined}
          help={uploadError ?? undefined}
        >
          <Upload
            accept={POSTER_ACCEPT}
            maxCount={1}
            listType="picture"
            fileList={fileList}
            disabled={busy}
            beforeUpload={(file) => {
              const problem = posterFileError(file);
              if (problem) {
                setUploadError(problem);
                return Upload.LIST_IGNORE;
              }
              setUploadError(null);
              return false;
            }}
            onChange={({ fileList: next }) => setFileList(next)}
          >
            <Button disabled={busy}>Choose poster</Button>
          </Upload>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={busy}>
              {uploading ? "Uploading poster…" : "Save movie"}
            </Button>
            <Button href="/movies" disabled={busy}>
              Cancel
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
