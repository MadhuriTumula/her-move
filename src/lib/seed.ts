import { collection, doc, setDoc, serverTimestamp, getDocs, query, limit } from 'firebase/firestore';
import { db } from './firebase';

export async function seedDemoData() {
  const chaptersSnap = await getDocs(query(collection(db, 'chapters'), limit(1)));
  if (!chaptersSnap.empty) return; // Already seeded

  console.log('Seeding demo data...');

  // 1. Create Chapters
  const chapters = [
    {
      id: 'demo-chapter',
      name: 'Founding Chapter',
      institutionName: 'Women Lead University',
      institutionType: 'University',
      city: 'New York',
      description: 'The inaugural Her Move chapter, dedicated to building the future of women in leadership.',
      leadUserId: 'system',
      isActive: true,
      createdAt: serverTimestamp()
    },
    {
      id: 'tech-chapter',
      name: 'Tech & Design Chapter',
      institutionName: 'Creative Arts College',
      institutionType: 'College',
      city: 'San Francisco',
      description: 'A chapter focused on bridging the gap for women in creative and technical fields.',
      leadUserId: 'system',
      isActive: true,
      createdAt: serverTimestamp()
    }
  ];

  for (const c of chapters) {
    await setDoc(doc(db, 'chapters', c.id), c);
  }

  // 2. Create Events
  const events = [
    {
      id: 'event-1',
      chapterId: 'demo-chapter',
      title: 'Her Reality: Game Night #01',
      category: 'Game Night',
      description: 'Join us for our first signature game night! We will be playing the "First Chair" scenario cards.',
      dateTime: serverTimestamp(),
      location: 'Student Union, Room 402',
      capacity: 30,
      createdBy: 'system',
      rsvps: []
    },
    {
      id: 'event-2',
      chapterId: 'demo-chapter',
      title: 'Monday Coffee Chat',
      category: 'Coffee Chat',
      description: 'Start your week with intentional connection. No agenda, just community.',
      dateTime: serverTimestamp(),
      location: 'Campus Cafe',
      capacity: 15,
      createdBy: 'system',
      rsvps: []
    }
  ];

  for (const e of events) {
    await setDoc(doc(db, 'events', e.id), e);
  }

  // 3. Create Resources
  const resources = [
    {
      id: 'res-1',
      chapterId: 'demo-chapter',
      title: 'Summer Leadership Internship',
      type: 'internship',
      description: 'A 10-week program focused on operational leadership and strategy for early-career women.',
      link: 'https://example.com/apply',
      createdBy: 'system',
      createdAt: serverTimestamp()
    },
    {
      id: 'res-2',
      chapterId: 'demo-chapter',
      title: 'Resume Workshop Recording',
      type: 'workshop',
      description: 'Watch the replay of our chapter workshop on tailoring your resume for leadership roles.',
      link: 'https://example.com/watch',
      createdBy: 'system',
      createdAt: serverTimestamp()
    }
  ];

  for (const r of resources) {
    await setDoc(doc(db, 'resources', r.id), r);
  }

  console.log('Demo data seeded successfully.');
}
