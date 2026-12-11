import {NotFoundContent} from '@/components/states'

/** 404 ohne Hinweis, ob ein Onboarding existiert oder nur nicht freigegeben ist (SEC-02). */
export default function NotFound() {
  return (
    <main id="inhalt" className="flex-1 pb-16">
      <NotFoundContent />
    </main>
  )
}
