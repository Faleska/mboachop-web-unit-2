// Wrong: unknown must be narrowed before it is used.
export function statusOf(json: string): string {
  const data: unknown = JSON.parse(json);
  return data.status;
}
