export const inquiryTemplate = (data: any) => {
  return `
  <div style="
    font-family: Arial, sans-serif;
    background: #f6f8fb;
    padding: 30px;
  ">

    <div style="
      max-width: 600px;
      margin: auto;
      background: #ffffff;
      border-radius: 10px;
      padding: 25px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    ">

      <h2 style="color:#111827; margin-bottom: 10px;">
        📩 New Project Inquiry
      </h2>

      <p style="color:#6b7280; margin-bottom: 20px;">
        You have received a new message from your website contact form.
      </p>

      <hr style="border:none; border-top:1px solid #eee;" />

      <table style="width:100%; margin-top:20px; font-size:14px; color:#111827;">
        <tr>
          <td><b>Name</b></td>
          <td>${data.name}</td>
        </tr>

        <tr>
          <td><b>Email</b></td>
          <td>${data.email}</td>
        </tr>

        ${data.phone ? `
        <tr>
          <td><b>Phone</b></td>
          <td>${data.phone}</td>
        </tr>` : ''}

        ${data.company ? `
        <tr>
          <td><b>Company</b></td>
          <td>${data.company}</td>
        </tr>` : ''}

        ${data.budget ? `
        <tr>
          <td><b>Budget</b></td>
          <td>${data.budget}</td>
        </tr>` : ''}

        ${data.projectType ? `
        <tr>
          <td><b>Project Type</b></td>
          <td>${data.projectType}</td>
        </tr>` : ''}

      </table>

      <div style="margin-top:20px;">
        <h3 style="margin-bottom:5px;">Requirements</h3>
        <p style="background:#f9fafb; padding:10px; border-radius:6px; white-space:pre-line;">
          ${data.requirements}
        </p>
      </div>

      <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />

      <p style="font-size:12px; color:#9ca3af;">
        This message was sent from your website contact form.
      </p>

    </div>
  </div>
  `;
};
