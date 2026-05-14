import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useState } from 'react';
import { CheckCircle2, Loader2, Calendar as CalendarIcon, Clock } from 'lucide-react';

const schema = z.object({
  name: z.string().min(1, '이름을 입력해주세요.'),
  phone: z.string().min(1, '연락처를 입력해주세요.'),
  date: z.string().min(1, '날짜를 입력해주세요.'),
  time: z.string().min(1, '시간을 입력해주세요.'),
  content: z.string(),
});

type FormData = z.infer<typeof schema>;

export function AppointmentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      date: '',
      time: '',
      content: '',
    }
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        ...data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
      reset();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'appointments');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="py-12 flex flex-col items-center text-center">
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="text-2xl font-bold mb-2">방문 예약 접수 완료!</h3>
        <p className="text-gray-500 mb-8">담당자가 확인 후 확정 연락을 드리겠습니다.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="text-brand-primary font-bold underline"
        >
          다른 예약하기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">방문자 성함</label>
        <input 
          {...register('name')}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">연락처</label>
        <input 
          {...register('phone')}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">희망 날짜</label>
          <div className="relative">
             <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
             <input 
                type="date"
                {...register('date')}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
             />
          </div>
          {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">희망 시간</label>
          <div className="relative">
             <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
             <select 
                {...register('time')}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all appearance-none"
             >
                <option value="">선택</option>
                {["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"].map(t => (
                   <option key={t} value={t}>{t}</option>
                ))}
             </select>
          </div>
          {errors.time && <p className="text-xs text-red-500 mt-1">{errors.time.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">상담 희망 내용</label>
        <textarea 
          {...register('content')}
          rows={3}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all resize-none"
          placeholder="예: 부모님 효도여행 일본 패키지 문의"
        />
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full py-4 bg-brand-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : '방문 예약 신청하기'}
      </button>
    </form>
  );
}
