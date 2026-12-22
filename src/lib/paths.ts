// 사이트 안 주소는 이 함수로만 만듭니다 (base 경로와 언어 경로를 한 곳에서 처리).
import { langPrefix, type Lang } from '../i18n/ui';
import { SITE } from '../config/site';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;
export const home = (lang: Lang) => `${base}${langPrefix(lang)}`;
export const coursePath = (lang: Lang, id: string) => `${home(lang)}courses/${id}/`;
export const aboutPath = (lang: Lang) => `${home(lang)}about/`;
// 대표 주소: 예전 주소(github.io/korly/...)로 빌드해도 정식 주소(korlytrip.com/...)를 가리킴
export const canonicalUrl = (pathname: string) => new URL(pathname.slice(base.length - 1), SITE.primaryUrl).href;
