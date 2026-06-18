import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

import { z } from 'zod';

const registrationSchema = z.object({
  name: z.string().min(1, 'Full name is required.'),
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
  phone: z.string().min(1, 'Phone number is required.').regex(/^\d{10}$/, 'Enter a valid 10-digit phone number.')
});

type Fields = z.infer<typeof registrationSchema>;
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'loading' | 'success' | 'error';

const RegistrationForm: React.FC = () => {
  const [form, setForm]   = useState<Fields>({ name:'', email:'', phone:'' });
  const [errs, setErrs]   = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errMsg, setErrMsg] = useState('');

  const validate = (): boolean => {
    const result = registrationSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Errors = {};
      result.error.issues.forEach(issue => {
        const field = issue.path[0] as keyof Errors;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrs(fieldErrors);
      return false;
    }
    setErrs({});
    return true;
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    if (name === 'phone') {
      value = value.replace(/\D/g, ''); // automatically strip non-digits
    }
    setForm(f => ({ ...f, [name]: value }));
    if (errs[name as keyof Errors]) setErrs(prev => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async () => {
    if (!validate()) return;
    setStatus('loading');
    setErrMsg('');
    try {
      const res  = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) setStatus('success');
      else { setErrMsg(data.error || 'Something went wrong.'); setStatus('error'); }
    } catch {
      setErrMsg('Could not connect. Please try again.');
      setStatus('error');
    }
  };

  const inputClass = (field: keyof Errors) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-300 outline-none focus:ring-2 transition-all ${
      errs[field]
        ? 'border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-teal-400 focus:ring-teal-100'
    }`;

  return (
    <section id="ws-register"
      className="py-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0d9488 0%,#14b8a6 45%,#6366f1 100%)' }}>
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full opacity-10 bg-white" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-white" />

      <div className="relative max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {status === 'success' ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily:"'Nunito',sans-serif" }}>
                🎉 You're registered!
              </h3>
              <p className="text-gray-500 text-sm">We'll contact you soon with next steps. Welcome to Kidrove!</p>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-black text-gray-900 text-center mb-1" style={{ fontFamily:"'Nunito',sans-serif" }}>
                Register Your Child Today
              </h2>
              <p className="text-gray-400 text-xs text-center mb-6">Secure your spot — limited seats available!</p>

              {status === 'error' && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl mb-5">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" /> {errMsg}
                </div>
              )}

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Full Name</label>
                  <input id="ws-name" name="name" type="text" value={form.name} onChange={onChange}
                    placeholder="Your child's full name" className={inputClass('name')} />
                  {errs.name && <p className="mt-1 text-xs text-red-500">{errs.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address</label>
                  <input id="ws-email" name="email" type="email" value={form.email} onChange={onChange}
                    placeholder="parent@example.com" className={inputClass('email')} />
                  {errs.email && <p className="mt-1 text-xs text-red-500">{errs.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Phone Number</label>
                  <input id="ws-phone" name="phone" type="tel" value={form.phone} onChange={onChange}
                    placeholder="10-digit mobile number" maxLength={10} className={inputClass('phone')} />
                  {errs.phone && <p className="mt-1 text-xs text-red-500">{errs.phone}</p>}
                </div>
                <button id="ws-submit" onClick={onSubmit} disabled={status === 'loading'}
                  className="w-full py-3.5 rounded-xl text-white font-black text-sm flex items-center justify-center gap-2 mt-1 disabled:opacity-70 hover:opacity-90 active:scale-95 transition-all"
                  style={{ fontFamily:"'Nunito',sans-serif", background:'linear-gradient(135deg,#0d9488,#14b8a6)' }}>
                  {status === 'loading'
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Enrolling…</>
                    : 'Enroll Now →'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
