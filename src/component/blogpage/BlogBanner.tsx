import React, { useEffect, useMemo } from 'react';
import { Container } from 'react-bootstrap';
import { BBanner } from '../../assets/images';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { fetchManageTitleBySlug } from '../../redux/slice/homepage/manageTitleSlice';
import type { AppDispatch, RootState } from '../../redux/store';

interface BlogBannerProps {
  className?: string;
  showFeatured?: boolean;
}

const BlogBanner: React.FC<BlogBannerProps> = ({ className = 'blog-banner-section', showFeatured = true }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();

  const { data: manageTitleData, loading, error } = useSelector(
    (state: RootState) => state.manageTitle
  );

  const blogBanner = useMemo(() => manageTitleData['blog-article'], [manageTitleData]);

  useEffect(() => {
    if (!blogBanner) {
      dispatch(fetchManageTitleBySlug('blog-article'));
    }
  }, [dispatch, blogBanner]);

  const isArabic = i18n.language === 'ar';
  const featuredLabel = isArabic
    ? blogBanner?.button_name_ar || blogBanner?.sub_title_ar || t('BlogBanner.featured')
    : blogBanner?.button_name_en || blogBanner?.sub_title_en || t('BlogBanner.featured');

  const title = isArabic
    ? blogBanner?.title_ar || blogBanner?.title_en || t('BlogBanner.title')
    : blogBanner?.title_en || blogBanner?.title_ar || t('BlogBanner.title');

  const author = isArabic
    ? blogBanner?.other_ar || blogBanner?.other_en || t('BlogBanner.by')
    : blogBanner?.other_en || blogBanner?.other_ar || t('BlogBanner.by');

  return (
    <section className={className}>
      <Container>
        <div className='blog-content'>
          <div className='blog-image'>
            <img src={BBanner} alt="Blog Banner" />
          </div>
          <div className='blog-text'>
            {showFeatured && <h5>{featuredLabel}</h5>}
            <h1>{title}</h1>
            <p>{author}</p>
            {!loading && error && !blogBanner && <p className='text-danger'>{error}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BlogBanner;
