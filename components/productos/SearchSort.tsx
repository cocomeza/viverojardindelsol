'use client'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'

interface SearchSortProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  sortBy: string
  onSortChange: (value: string) => void
  sortOrder: string
  onSortOrderChange: (value: string) => void
}

export function SearchSort({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  sortOrder, 
  onSortOrderChange 
}: SearchSortProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center flex-1">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar plantas..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-10 bg-white border border-gray-200 rounded-xl focus:border-[#2E6A4B] focus:ring-1 focus:ring-[#2E6A4B]/20"
        />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 whitespace-nowrap">Ordenar por</span>
        <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
          const [newSortBy, newSortOrder] = value.split('-')
          if (newSortBy && newSortOrder) {
            onSortChange(newSortBy)
            onSortOrderChange(newSortOrder)
          }
        }}>
          <SelectTrigger className="w-44 h-10 bg-white border border-gray-200 rounded-xl focus:border-[#2E6A4B] focus:ring-1 focus:ring-[#2E6A4B]/20">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Nombre A-Z</SelectItem>
            <SelectItem value="name-desc">Nombre Z-A</SelectItem>
            <SelectItem value="price-asc">Precio menor a mayor</SelectItem>
            <SelectItem value="price-desc">Precio mayor a menor</SelectItem>
            <SelectItem value="stock-desc">Más stock</SelectItem>
            <SelectItem value="stock-asc">Menos stock</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
