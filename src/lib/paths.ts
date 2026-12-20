// 사이트 안 주소는 이 함수로만 만듭니다 (base 경로와 언어 경로를 한 곳에서 처리).
import { langPrefix, type Lang } from '../i18n/ui';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;
export const home = (lang: Lang) => `${base}${langPrefix(lang)}`;
export const coursePath = (lang: Lang, id: string) => `${home(lang)}courses/${id}/`;
export const aboutPath = (lang: Lang) => `${home(lang)}about/`;
