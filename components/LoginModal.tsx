import React, { useState } from 'react';
import Modal from './Modal';
import { hashString } from '../utils/auth';

interface LoginModalProps {
  isOpen: boolean;
  mainPasswordHash: string | null;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  setToastMessage: (message: string) => void;
  setShowLoginModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  mainPasswordHash,
  setIsAuthenticated,
  setToastMessage,
  setShowLoginModal,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!mainPasswordHash) {
      setError('لا توجد كلمة مرور رئيسية معدة.');
      return;
    }

    const inputHash = await hashString(password);
    if (inputHash === mainPasswordHash) {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      setToastMessage('تم تسجيل الدخول بنجاح.');
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={() => { /* Prevent closing */ }} title="تسجيل الدخول إلى التطبيق">
      <form onSubmit={handleLogin} className="space-y-4">
        <p className="text-sm text-slate-400 mb-4">أدخل كلمة المرور الرئيسية للوصول إلى التطبيق.</p>
        <input
          type="password"
          id="password"
          className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-label="كلمة المرور"
          required
        />
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button
          type="submit"
          className="w-full px-4 py-2 bg-cyan-600 text-white font-semibold rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          تسجيل الدخول
        </button>
      </form>
    </Modal>
  );
};

export default LoginModal;