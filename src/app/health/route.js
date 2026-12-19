export async function GET() {
  return Response.json({
    status: "OK",
    message: "CloudWise backend is healthy"
  });
}