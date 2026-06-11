export const inquiryTemplate = (data: any) => {
    return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>📩 New Inquiry Received</h2>

      <p><b>Name:</b> ${data.name}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Company:</b> ${data.company || '-'}</p>
      <p><b>Budget:</b> ${data.budget || '-'}</p>
      <p><b>Project Type:</b> ${data.projectType || '-'}</p>

      <hr />

      <p><b>Requirements:</b></p>
      <p>${data.requirements}</p>
    </div>
  `;
};