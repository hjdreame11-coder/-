import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

const schema = z.object({
  name: z.string().min(1, '이름을 입력해주세요.'),
  phone: z.string().min(1, '연락처를 입력해주세요.'),
  destination: z.string().min(1, '여행지를 입력해주세요.'),
  period: z.string(),
  departure: z.string(),
  peopleCount: z.coerce.number(),
  budget: z.string(),
  content: z.string(),
});

type FormData = z.infer<typeof schema>;

export function InquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      destination: '',
      period: '',
      departure: '',
      peopleCount: 2,
      budget: '',
      content: '',
    }
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
      reset();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'inquiries');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="py-12 flex flex-col items-center text-center">
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="text-2xl font-bold mb-2">상담 신청 완료!</h3>
        <p className="text-gray-500 mb-8">담당자가 최대한 빨리 확인 후 연락드리겠습니다.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="text-brand-primary font-bold underline"
        >
          추가 문의하기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">성함</label>
          <input 
            {...register('name')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="홍길동"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">연락처</label>
          <input 
            {...register('phone')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="010-0000-0000"
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">희망 여행지</label>
          <input 
            {...register('destination')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="예: 일본 오사카, 다낭"
          />
          {errors.destination && <p className="text-xs text-red-500 mt-1">{errors.destination.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">여행 기간</label>
          <input 
            {...register('period')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="예: 3박 4일, 5월 중순"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">출발지</label>
          <input 
            {...register('departure')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="예: 인천, 김해"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">인원</label>
          <input 
            type="number"
            {...register('peopleCount')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">예상 예산</label>
          <input 
            {...register('budget')}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="예: 인당 100~150"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">문의 내용 (상세)</label>
        <textarea 
          {...register('content')}
          rows={4}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all resize-none"
          placeholder="방 종류, 부모님 동행 여부 등 궁금한 점을 적어주세요."
        />
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full py-4 bg-brand-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : '여행 상담 신청하기'}
      </button>
    </form>
  );
}
