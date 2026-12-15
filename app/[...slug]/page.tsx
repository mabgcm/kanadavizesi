import { ExpressEntryGuide } from '@/components/express-entry-guide';
import { expressEntry } from '@/lib/content';
import { WorkPermitGuide } from '@/components/work-permit-guide';
import { workPermit } from '@/lib/content';
import { StudyPermitGuide } from '@/components/study-permit-guide';
import { studyPermit } from '@/lib/study-permit';
import { ArrivalGuide } from '@/components/arrival-guide';
import { arrivalPath, arrivalDates, arrivalDescription } from '@/lib/arrival';
import { VisitorVisaGuide } from '@/components/visitor-visa-guide';
import {
  visitorVisaPath,
  visitorVisaDescription,
  visitorVisaFacts,
} from '@/lib/visitor-visa';
import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleTemplate } from '@/components/article-template';
import { TurkiyeKanadaGuide } from '@/components/turkiye-kanada-guide';
import { LegalWaysGuide } from '@/components/legal-ways-guide';
import { VisaRefusalGuide } from '@/components/visa-refusal-guide';
import { NoEnglishGuide } from '@/components/no-english-guide';
import { HighSchoolGuide } from '@/components/high-school-guide';
import { TrustedBusinessGuide } from '@/components/trusted-business-guide';
import {
  articleMap,
  articles,
  legalWays,
  visaRefusal,
  noEnglish,
  highSchool,
  trustedBusiness,
  TURKIYE_KANADA_GUIDE_DATES,
} from '@/lib/content';

type Props = { params: Promise<{ slug: string[] }> };
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.path.slice(1).split('/') }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articleMap.get(`/${slug.join('/')}`);
  if (!article) return {};
  if (article.path === expressEntry.path)
    return pageMetadata({
      path: expressEntry.path,
      title: expressEntry.title,
      description: expressEntry.description,
      article: true,
      modified: expressEntry.reviewedAt,
      published: expressEntry.publishedAt,
    });
  if (article.path === workPermit.path)
    return pageMetadata({
      path: workPermit.path,
      title: workPermit.title,
      description: workPermit.description,
      article: true,
      modified: workPermit.reviewedAt,
    });
  if (article.path === studyPermit.path)
    return pageMetadata({
      path: studyPermit.path,
      title: studyPermit.seoTitle,
      description: studyPermit.description,
      article: true,
    });
  if (article.path === arrivalPath) {
    const base = pageMetadata({
      path: arrivalPath,
      title: 'Kanada’da İlk 90 Gün: Yeni Gelenler İçin Rehber',
      description: arrivalDescription,
      article: true,
      published: arrivalDates.published,
      modified: arrivalDates.modified,
    });
    return {
      ...base,
      openGraph: {
        ...base.openGraph,
        title: 'Kanada’da İlk 90 Gün: Yapılacaklar Listesi',
        description:
          'İlk 48 saatten 90. güne kadar Kanada’da hayat kurarken tamamlamanız gereken işlemler ve resmî kaynaklar.',
      },
    };
  }
  if (article.path === visitorVisaPath)
    return pageMetadata({
      path: article.path,
      title: `Kanada Ziyaretçi Vizesi ${visitorVisaFacts.seoYear}: Şartlar ve Belgeler`,
      description: visitorVisaDescription,
      article: true,
      modified: visitorVisaFacts.reviewedAt,
    });
  if (article.path === legalWays.path)
    return pageMetadata({
      path: article.path,
      title: legalWays.seoTitle,
      description: legalWays.description,
      article: true,
      modified: legalWays.reviewedAt,
      published: legalWays.publishedAt,
    });
  if (article.path === visaRefusal.path)
    return pageMetadata({
      path: article.path,
      title: visaRefusal.seoTitle,
      description: visaRefusal.description,
      article: true,
      modified: visaRefusal.reviewedAt,
      published: visaRefusal.publishedAt,
    });
  if (article.path === noEnglish.path)
    return pageMetadata({
      path: article.path,
      title: noEnglish.seoTitle,
      description: noEnglish.description,
      article: true,
      modified: noEnglish.reviewedAt,
      published: noEnglish.publishedAt,
    });
  if (article.path === highSchool.path)
    return pageMetadata({
      path: article.path,
      title: highSchool.seoTitle,
      description: highSchool.description,
      article: true,
      modified: highSchool.reviewedAt,
      published: highSchool.publishedAt,
    });
  if (article.path === trustedBusiness.path)
    return pageMetadata({
      path: article.path,
      title: trustedBusiness.seoTitle,
      description: trustedBusiness.description,
      article: true,
      modified: trustedBusiness.reviewedAt,
      published: trustedBusiness.publishedAt,
    });
  if (article.path === '/rehberler/turkiyeden-kanadaya-nasil-gidilir')
    return pageMetadata({
      path: article.path,
      title: 'Türkiye’den Kanada’ya Nasıl Gidilir? 2026 Rehberi',
      description:
        'Türkiye’den Kanada’ya ziyaret, eğitim, çalışma veya kalıcı oturum yollarını karşılaştırın; koşulları, bütçeyi ve sonraki adımları öğrenin.',
      article: true,
      modified: TURKIYE_KANADA_GUIDE_DATES.modified,
      published: TURKIYE_KANADA_GUIDE_DATES.published,
    });
  return pageMetadata({
    path: article.path,
    title: article.title,
    description: article.description,
    index: article.contentStatus === 'complete',
    article: article.contentStatus === 'complete',
  });
}
export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const article = articleMap.get(`/${slug.join('/')}`);
  if (!article) notFound();
  if (article.path === expressEntry.path) return <ExpressEntryGuide />;
  if (article.path === workPermit.path) return <WorkPermitGuide />;
  if (article.path === studyPermit.path) return <StudyPermitGuide />;
  if (article.path === arrivalPath) return <ArrivalGuide />;
  if (article.path === legalWays.path) return <LegalWaysGuide />;
  if (article.path === visaRefusal.path) return <VisaRefusalGuide />;
  if (article.path === noEnglish.path) return <NoEnglishGuide />;
  if (article.path === highSchool.path) return <HighSchoolGuide />;
  if (article.path === trustedBusiness.path) return <TrustedBusinessGuide />;
  if (article.path === '/rehberler/turkiyeden-kanadaya-nasil-gidilir')
    return <TurkiyeKanadaGuide />;
  if (article.path === visitorVisaPath) return <VisitorVisaGuide />;
  return <ArticleTemplate article={article} />;
}
