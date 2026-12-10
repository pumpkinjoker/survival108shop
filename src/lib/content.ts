import { getCollection } from 'astro:content';

export const categories = [
  { id: 'preparedness', label: 'เตรียมพร้อม', english: 'BE READY', description: 'เริ่มจากสิ่งใกล้ตัว ก่อนเหตุไม่คาดคิด', icon: 'pack' },
  { id: 'water', label: 'น้ำและอาหาร', english: 'WATER & FOOD', description: 'เข้าใจของจำเป็น เลือกวิธีให้ถูก', icon: 'water' },
  { id: 'power', label: 'ไฟและพลังงาน', english: 'LIGHT & POWER', description: 'รู้จักพลังงานสำรองสำหรับชีวิตจริง', icon: 'sun' },
  { id: 'nature', label: 'ธรรมชาติและวิทยาศาสตร์', english: 'NATURE & SCIENCE', description: 'สังเกต เรียนรู้ และอยู่กับธรรมชาติ', icon: 'leaf' },
] as const;

export const categoryName = (id: string) => categories.find(c => c.id === id)?.label ?? 'เลือกอุปกรณ์';
export const dateLabel = (date: Date) => new Intl.DateTimeFormat('th-TH', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Bangkok' }).format(date);
export async function publishedPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
