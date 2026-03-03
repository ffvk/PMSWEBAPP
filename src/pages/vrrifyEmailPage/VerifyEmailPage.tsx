import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { verifyEmailAPI } from "../../services/auth-service";
import { toast } from "react-toastify";


const VerifyEmailPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleVerify = async () => {

        const token = searchParams.get('token');

        if (!token) {
            setMessage('Verification token is missing.');
            setStatus('error');
            return;
        }

        setStatus('verifying');
        try {
            const response = await verifyEmailAPI(token);

            toast.success(response.message)
            navigate("/create-password", { state: { token } });

            setMessage(' Your email has been successfully verified!');
        } catch (error: any) {
            setStatus('error');
            setMessage(error?.response?.data?.detail || 'Verification failed. Token might be invalid or expired.');
        }
    };

    return (
        <div className="text-center">
            <p>Please click the button below to verify your email address.</p>
            <button
                className="btn btn-sm btn-primary"
                onClick={handleVerify}
                disabled={status === 'verifying'}
            >
                {status === 'verifying' ? 'Verifying...' : 'Verify Your Email'}
            </button>
            {message && (
                <p style={{ marginTop: '1rem', fontWeight: 'bold', color: status === 'success' ? 'green' : 'red' }}>
                    {message}
                </p>
            )}
        </div>

    );
};



export default VerifyEmailPage