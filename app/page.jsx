import Index from '@/src/landing/Index'
import { NextResponse } from 'next/server'
 
NextResponse.redirect(new URL(`${process.env.BASE_MAIN}`,  `${process.env.BASE_MAIN}/`))

export const metadata = {
  robots: {
    index: true,
    follow: true,
  },
  // title: "بیت‌هوم؛ خرید و فروش متری مسکن",
  // description: "بیت‌هوم بهترین پلتفرم خرید متری مسکن در ایران است؛ بستری قانونی و شفاف که تضامین محکم دارد و فروش متری مسکن را تسهیل میکند.",
};

export default function Home() {
  return (
    <>
        <Index />
    </>
  );
}
