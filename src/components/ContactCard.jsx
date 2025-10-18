import { Star, Phone, Mail, MessageCircle, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

export default function ContactCard({ contact, onEdit, onDelete, onToggleFavorite }) {
  const getInitials = () => {
    const first = contact.firstName?.[0] || ''
    const last = contact.lastName?.[0] || ''
    return (first + last).toUpperCase()
  }

  const handleCall = () => {
    if (contact.phone) {
      window.location.href = `tel:${contact.phone}`
    }
  }

  const handleEmail = () => {
    if (contact.email) {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const handleWhatsApp = () => {
    if (contact.whatsapp) {
      const cleanNumber = contact.whatsapp.replace(/[^\d+]/g, '')
      window.open(`https://wa.me/${cleanNumber}`, '_blank')
    }
  }

  return (
    <div className="contact-card p-6 md:p-8">
      {/* Card Holes */}
      <div className="card-holes">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="card-hole" />
        ))}
      </div>

      {/* Profile Image */}
      <div className="flex justify-center mb-6">
        <div className="brass-frame">
          <div className="w-24 h-24 rounded-full bg-cream-paper flex items-center justify-center">
            <span className="text-4xl font-bold text-dark-leather">
              {getInitials()}
            </span>
          </div>
        </div>
      </div>

      {/* Name */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 font-mono">
        {contact.firstName} {contact.lastName}
      </h2>

      {/* Divider */}
      <div className="h-0.5 bg-brass-gold my-4" />

      {/* Contact Information */}
      <div className="space-y-3 mb-4">
        {contact.phone && (
          <div 
            onClick={handleCall}
            className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer transition-colors"
          >
            <Phone className="w-5 h-5 text-dark-leather" />
            <span className="flex-1 font-mono">{contact.phone}</span>
            <span className="text-xs text-muted-foreground">CALL</span>
          </div>
        )}

        {contact.whatsapp && (
          <div 
            onClick={handleWhatsApp}
            className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-dark-leather" />
            <span className="flex-1 font-mono">WhatsApp</span>
            <span className="text-xs text-muted-foreground">CHAT</span>
          </div>
        )}

        {contact.email && (
          <div 
            onClick={handleEmail}
            className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer transition-colors"
          >
            <Mail className="w-5 h-5 text-dark-leather" />
            <span className="flex-1 font-mono text-sm">{contact.email}</span>
            <span className="text-xs text-muted-foreground">MAIL</span>
          </div>
        )}
      </div>

      {/* Notes */}
      {contact.notes && (
        <div className="mb-4 p-3 bg-white/50 rounded-lg border border-dark-leather/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold font-mono">NOTES:</span>
          </div>
          <p className="text-sm font-mono whitespace-pre-wrap">{contact.notes}</p>
        </div>
      )}

      {/* Tags */}
      {contact.tags && contact.tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {contact.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-brass-gold/30 rounded-full text-xs font-mono font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 pt-4 border-t border-brass-gold">
        <button
          onClick={onToggleFavorite}
          className="p-2 rounded-lg hover:bg-black/10 transition-colors"
          title={contact.isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Star
            className={`w-6 h-6 ${
              contact.isFavorite ? 'fill-yellow-500 text-yellow-500' : 'text-dark-leather'
            }`}
          />
        </button>
        <button
          onClick={onEdit}
          className="p-2 rounded-lg hover:bg-black/10 transition-colors"
          title="Edit contact"
        >
          <Edit className="w-6 h-6 text-dark-leather" />
        </button>
        <button
          onClick={onDelete}
          className="p-2 rounded-lg hover:bg-black/10 transition-colors"
          title="Delete contact"
        >
          <Trash2 className="w-6 h-6 text-burgundy-accent" />
        </button>
      </div>
    </div>
  )
}

