export class KycService {
  async submit(userId: number, docs: any) {
    // Armazene a referência dos documentos (S3) e marque como 'pending'
    return { ok: true, status: 'pending' };
  }
  async review(userId: number, approve: boolean) {
    return { ok: true, status: approve ? 'verified' : 'rejected' };
  }
}
