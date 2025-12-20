import Link from 'next/link';
import { redirect, RedirectType } from 'next/navigation'

export default function HomePage() {
  return (
    redirect('/docs', RedirectType.push)
  );
}
