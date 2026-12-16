import { redirect } from 'next/navigation';

/**
 * A Family Space lands on its Family Tree. The Tapestry (the Space's
 * content view, which subsumes what the backend scope calls the Family
 * Library) is the next item in the Space nav.
 *
 * When Circles ship, a container without lineage has no tree page (see
 * `lineageOnly` in AppNav), so this must land on the Tapestry for those.
 */
export default function SpacesPage() {
  redirect('/spaces/tree');
}
