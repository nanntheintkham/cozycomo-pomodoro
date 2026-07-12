import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface WelcomeNameDialogProps {
  open: boolean
  onSubmit: (name: string) => void
}

export function WelcomeNameDialog({ open, onSubmit }: WelcomeNameDialogProps) {
  const [name, setName] = useState('')

  function submit(value: string) {
    const trimmed = value.trim()
    onSubmit(trimmed || 'friend')
  }

  return (
    <Dialog open={open}>
      <DialogContent
        hideClose
        className="text-center"
        onEscapeKeyDown={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <span className="mx-auto mb-2 block text-4xl">🌸</span>
        <DialogTitle className="text-center">Welcome to Cozycomo!</DialogTitle>
        <DialogDescription className="text-center">What should we call you?</DialogDescription>

        <form
          className="mt-5 flex flex-col items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            submit(name)
          }}
        >
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex"
            className="w-full max-w-xs rounded-full bg-white/80 px-4 py-2.5 text-center text-sm outline-none ring-1 ring-blush-200 placeholder:text-latte-300 focus:ring-blush-400"
          />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={!name.trim()}>
              Let's begin ✨
            </Button>
            <button
              type="button"
              onClick={() => submit('')}
              className="text-xs font-medium text-latte-300 underline-offset-2 hover:underline"
            >
              Skip for now
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
