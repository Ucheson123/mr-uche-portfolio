import { fail, type Actions } from '@sveltejs/kit';
import { Resend } from 'resend';
import { env } from '$env/dynamic/private';

// Initialize Resend with your private environment variable
const resend = new Resend(env.RESEND_API_KEY);

export const actions: Actions = {
    default: async ({ request }) => {
        // Extract data from the form
        const data = await request.formData();
        const name = data.get('name')?.toString();
        const email = data.get('email')?.toString();
        const protocol = data.get('protocol')?.toString() || 'General Inquiry';
        const payload = data.get('payload')?.toString();

        // Server-side validation
        if (!name || !email || !payload) {
            return fail(400, { 
                error: 'Missing required parameters. Please complete the transmission form.' 
            });
        }

        try {
            // Send the email via Resend
            const { error: resendError } = await resend.emails.send({
                from: 'Transmission Node <onboarding@resend.dev>',
                to: ['mrucheesegbue@gmail.com'], 
                subject: `New Payload [${protocol}] from ${name}`,
                html: `
                    <div style="font-family: monospace; color: #131313;">
                        <h2>New Transmission Received</h2>
                        <hr />
                        <p><strong>Identity:</strong> ${name}</p>
                        <p><strong>Return Vector:</strong> ${email}</p>
                        <p><strong>Protocol Type:</strong> ${protocol}</p>
                        <br />
                        <p><strong>Payload Data:</strong></p>
                        <p style="background-color: #f4f4f4; padding: 12px; border-left: 4px solid #494bd6;">
                            ${payload}
                        </p>
                    </div>
                `
            });

            if (resendError) {
                return fail(500, { error: 'Transmission failed. Destination node unreachable.' });
            }

            // Return success state to the client
            return { success: true };

        } catch (err) {
            return fail(500, { error: 'Internal system error during transmission.' });
        }
    }
};
