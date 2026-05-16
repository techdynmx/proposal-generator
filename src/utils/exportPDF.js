import html2canvas from 'html2canvas-pro'
import { jsPDF } from 'jspdf'

function buildFilename(clientBusiness) {
  const safe = clientBusiness.trim().replace(/[^a-zA-Z0-9]+/g, '_')
  const date = new Date().toISOString().split('T')[0]
  return `${safe}_Proposal_${date}.pdf`
}

export async function exportToPDF(element, clientBusiness) {
  // Scroll to top of element before capture so nothing is clipped
  element.scrollIntoView({ block: 'start' })

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,       // allows cross-origin fonts (Google Fonts) without crashing
    backgroundColor: '#ffffff',
    logging: false,
    scrollX: 0,
    scrollY: 0,
  })

  const imgData = canvas.toDataURL('image/jpeg', 0.95)

  // A4 in mm
  const PAGE_W = 210
  const PAGE_H = 297

  const imgW = PAGE_W
  const imgH = (canvas.height * PAGE_W) / canvas.width

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  let remaining = imgH
  let yOffset = 0

  pdf.addImage(imgData, 'JPEG', 0, yOffset, imgW, imgH)
  remaining -= PAGE_H

  while (remaining > 0) {
    yOffset -= PAGE_H
    pdf.addPage()
    pdf.addImage(imgData, 'JPEG', 0, yOffset, imgW, imgH)
    remaining -= PAGE_H
  }

  pdf.save(buildFilename(clientBusiness))
}
