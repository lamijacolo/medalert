import { PHOTOS } from '../utils/photos.js';
import Photo from './Photo.jsx';

/** Login and registration share this layout: the form next to a photo. */
export default function AuthPanel({ title, children }) {
  return (
    <div className="grid md:min-h-[42rem] md:grid-cols-2">
      <div className="mx-auto w-full max-w-md px-5 py-14">
        <h1 className="mb-8">{title}</h1>
        {children}
      </div>
      <div className="relative max-md:hidden">
        <Photo photo={PHOTOS.login} className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}
