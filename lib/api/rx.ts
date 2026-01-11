// Rx validation API calls

export async function validatePrescription(file: File) {
  // Prescription validation logic will be implemented here
  return { success: true, medicines: [] };
}

export async function uploadPrescription(formData: FormData) {
  // Upload prescription to server
  return { success: true, id: '' };
}
