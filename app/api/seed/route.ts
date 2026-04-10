export async function GET() {
    // Simulasi proses seeding data base
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi delay seeding
    return Response.json({ message: "Database berhasil di-seed"});
}