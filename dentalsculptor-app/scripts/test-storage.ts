import {
  extractStorageKeyFromUrl,
  getSelectedStorageBackend,
  getStorageBackendFromUrl,
  isSelectedStorageConfigured,
} from "../src/lib/storage";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const previous = {
  backend: process.env.STORAGE_BACKEND,
  bucket: process.env.AWS_S3_BUCKET,
  accessKey: process.env.AWS_ACCESS_KEY_ID,
  secretKey: process.env.AWS_SECRET_ACCESS_KEY,
};

try {
  process.env.STORAGE_BACKEND = "s3";
  process.env.AWS_S3_BUCKET = "dentalsculptor-test";
  process.env.AWS_ACCESS_KEY_ID = "test-access-key";
  process.env.AWS_SECRET_ACCESS_KEY = "test-secret-key";

  assert(getSelectedStorageBackend() === "s3", "S3 must be the selected backend.");
  assert(isSelectedStorageConfigured(), "Complete S3 configuration must be accepted.");

  const s3Url =
    "https://dentalsculptor-test.s3.eu-west-1.amazonaws.com/users/u/model.glb?X-Amz-Signature=redacted";
  assert(getStorageBackendFromUrl(s3Url) === "s3", "S3 URLs must retain an S3 backend hint.");
  assert(
    extractStorageKeyFromUrl(s3Url) === "users/u/model.glb",
    "S3 object keys must survive expired query strings."
  );

  const supabaseUrl =
    "https://example.supabase.co/storage/v1/object/public/assets/users/u/model.glb";
  assert(
    getStorageBackendFromUrl(supabaseUrl) === "supabase",
    "Supabase URLs must retain a Supabase backend hint."
  );
  assert(
    extractStorageKeyFromUrl(supabaseUrl) === "users/u/model.glb",
    "Supabase object keys must be recovered."
  );

  delete process.env.AWS_SECRET_ACCESS_KEY;
  assert(!isSelectedStorageConfigured(), "Partial S3 credentials must fail closed.");
} finally {
  if (previous.backend === undefined) delete process.env.STORAGE_BACKEND;
  else process.env.STORAGE_BACKEND = previous.backend;
  if (previous.bucket === undefined) delete process.env.AWS_S3_BUCKET;
  else process.env.AWS_S3_BUCKET = previous.bucket;
  if (previous.accessKey === undefined) delete process.env.AWS_ACCESS_KEY_ID;
  else process.env.AWS_ACCESS_KEY_ID = previous.accessKey;
  if (previous.secretKey === undefined) delete process.env.AWS_SECRET_ACCESS_KEY;
  else process.env.AWS_SECRET_ACCESS_KEY = previous.secretKey;
}

console.log("Validated S3/Supabase storage selection, URL routing, and fail-closed configuration.");
