import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Inquiry, Appointment, Status } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Info, Trash2, CheckCircle, RefreshCcw, Download, MessageCircle, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeView, setActiveView] = useState<'inquiry' | 'appointment'>('inquiry');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const qInq = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const qApp = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));

    const unsubInq = onSnapshot(qInq, (snap) => {
      setInquiries(snap.docs.map(d => ({ id: d.id, ...d.data() } as Inquiry)));
      setLoading(false);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'inquiries'));

    const unsubApp = onSnapshot(qApp, (snap) => {
      setAppointments(snap.docs.map(d => ({ id: d.id, ...d.data() } as Appointment)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'appointments'));

    return () => { unsubInq(); unsubApp(); };
  }, []);

  const updateStatus = async (col: string, id: string, status: Status) => {
    try {
      await updateDoc(doc(db, col, id), { status });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, col);
    }
  };

  const deleteItem = async (col: string, id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    try {
      await deleteDoc(doc(db, col, id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, col);
    }
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-700';
      case 'consulting': return 'bg-yellow-100 text-yellow-700';
      case 'reserved': return 'bg-purple-100 text-purple-700';
      case 'completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const downloadCSV = () => {
    const data = activeView === 'inquiry' ? inquiries : appointments;
    const headers = activeView === 'inquiry' 
      ? ['날짜', '성함', '연락처', '희망여행지', '상태']
      : ['날짜', '성함', '연락처', '방문일', '방문시간', '상태'];
    
    const csvContent = [
      headers.join(','),
      ...data.map(item => {
        const date = item.createdAt?.toDate ? format(item.createdAt.toDate(), 'yyyy-MM-dd') : '';
        if ('destination' in item) {
          return [date, item.name, item.phone, item.destination, item.status].join(',');
        } else {
           return [date, item.name, item.phone, item.date, item.time, item.status].join(',');
        }
      })
    ].join('\n');

    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${activeView}_list.csv`);
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-brand-primary">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium">웹사이트로 이동</span>
          </button>
          <h1 className="font-bold text-lg">모두의비서실 관리자</h1>
          <div className="flex items-center gap-3">
             <button onClick={downloadCSV} className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-gray-600">
                <Download className="w-5 h-5" />
             </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveView('inquiry')}
            className={cn(
              "px-6 py-3 rounded-xl font-bold transition-all",
              activeView === 'inquiry' ? "bg-brand-primary text-white shadow-lg" : "bg-white text-gray-500 hover:bg-gray-100"
            )}
          >
            온라인 문의 ({inquiries.length})
          </button>
          <button 
            onClick={() => setActiveView('appointment')}
            className={cn(
              "px-6 py-3 rounded-xl font-bold transition-all",
              activeView === 'appointment' ? "bg-brand-primary text-white shadow-lg" : "bg-white text-gray-500 hover:bg-gray-100"
            )}
          >
            방문 예약 ({appointments.length})
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase uppercase">날짜</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase uppercase">성함 / 연락처</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase uppercase">내용</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase uppercase">상태</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase uppercase">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {activeView === 'inquiry' ? inquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-500">
                        {inq.createdAt?.toDate ? format(inq.createdAt.toDate(), 'MM/dd HH:mm') : '-'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{inq.name}</p>
                      <button 
                        onClick={() => window.open(`tel:${inq.phone}`)}
                        className="text-xs text-brand-primary hover:underline flex items-center gap-1"
                      >
                         {inq.phone} <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="text-sm line-clamp-2">
                        <span className="font-bold text-brand-primary">[{inq.destination}]</span> {inq.content || '내용 없음'}
                      </div>
                      <div className="mt-1 flex gap-2">
                         <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded">{inq.period || '기간미정'}</span>
                         <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded">{inq.peopleCount}명</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={inq.status} 
                        onChange={(e) => updateStatus('inquiries', inq.id!, e.target.value as Status)}
                        className={cn("text-xs font-bold px-2 py-1 rounded-full outline-none", getStatusColor(inq.status))}
                      >
                        <option value="new">신규</option>
                        <option value="consulting">상담중</option>
                        <option value="reserved">예약</option>
                        <option value="completed">완료</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 pt-4 flex gap-2">
                       <button 
                        onClick={() => window.open(`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}`)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                        title="KakaoTalk (Simulated with WhatsApp link style)"
                       >
                         <MessageCircle className="w-4 h-4" />
                       </button>
                       <button 
                        onClick={() => deleteItem('inquiries', inq.id!)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </td>
                  </tr>
                )) : appointments.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-500">
                        {app.createdAt?.toDate ? format(app.createdAt.toDate(), 'MM/dd HH:mm') : '-'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{app.name}</p>
                      <button 
                        onClick={() => window.open(`tel:${app.phone}`)}
                        className="text-xs text-brand-primary hover:underline flex items-center gap-1"
                      >
                         {app.phone} <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm mb-1">
                        <span className="font-bold text-brand-accent">{app.date} {app.time}</span>
                      </p>
                      <p className="text-xs text-gray-400 line-clamp-1">{app.content || '내용 없음'}</p>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={app.status} 
                        onChange={(e) => updateStatus('appointments', app.id!, e.target.value as Status)}
                        className={cn("text-xs font-bold px-2 py-1 rounded-full outline-none", getStatusColor(app.status))}
                      >
                        <option value="new">신규</option>
                        <option value="consulting">상담중</option>
                        <option value="reserved">예약</option>
                        <option value="completed">완료</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 pt-4 flex gap-2">
                       <button 
                        onClick={() => window.open(`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}`)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                       >
                         <MessageCircle className="w-4 h-4" />
                       </button>
                       <button 
                        onClick={() => deleteItem('appointments', app.id!)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {((activeView === 'inquiry' && inquiries.length === 0) || (activeView === 'appointment' && appointments.length === 0)) && (
               <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Info className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-gray-400 font-medium">내역이 없습니다.</p>
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
