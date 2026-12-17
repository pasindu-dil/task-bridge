import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import { inputClass, textareaClass } from '@/components/ui/styles'
import { platformCategories } from '@/features/admin/data/mockAdmin'
import { categories as visuals } from '@/features/services/data/mockServices'

export default function AdminCategoriesPage() {
  const { notify } = useOutletContext()
  const [items, setItems] = useState(platformCategories)
  const [editing, setEditing] = useState(null)

  const save = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setItems(editing.id
      ? items.map((c) => (c.id === editing.id ? { ...c, ...data } : c))
      : [...items, { id: Date.now(), slug: data.name.toLowerCase().replace(/\W+/g, '-'), ...data, organizations: 0, services: 0, active: true }])
    notify(editing.id ? 'Category updated' : 'Category created')
    setEditing(null)
  }

  return (
    <>
      <PageHeader title="Service categories" description="Platform-wide categories organizations can offer services in." actions={<Button icon="plus" onClick={() => setEditing({})}>New category</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((c) => {
          const visual = visuals.find((v) => v.slug === c.slug)
          return (
            <article key={c.id} className={`rounded-2xl border border-line bg-surface p-5 ${c.active ? '' : 'opacity-70'}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-surface-sunken text-xl text-ink/50" style={{ background: visual?.color }} aria-hidden="true">{visual?.icon ?? '•'}</span>
                {c.active ? <Badge tone="brand" dot>Active</Badge> : <Badge dot>Hidden</Badge>}
              </div>
              <h2 className="mt-4 font-bold text-ink">{c.name}</h2>
              <p className="mt-1 text-sm text-subtle">{c.description}</p>
              <p className="mt-4 text-xs text-muted"><strong className="text-ink">{c.organizations}</strong> organizations · <strong className="text-ink">{c.services}</strong> services</p>
              <div className="mt-4 flex gap-2 border-t border-line pt-4">
                <Button size="sm" variant="secondary" onClick={() => setEditing(c)}>Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => { setItems(items.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x))); notify(`${c.name} ${c.active ? 'hidden' : 'activated'}`) }}>
                  {c.active ? 'Hide' : 'Activate'}
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing?.id ? 'Edit category' : 'New category'}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit" form="category-form">Save</Button></>}
      >
        {editing && (
          <form id="category-form" onSubmit={save} className="grid gap-4">
            <Field label="Name" required><input name="name" required defaultValue={editing.name} className={inputClass} /></Field>
            <Field label="Description" required><textarea name="description" required defaultValue={editing.description} className={textareaClass} /></Field>
          </form>
        )}
      </Dialog>
    </>
  )
}
