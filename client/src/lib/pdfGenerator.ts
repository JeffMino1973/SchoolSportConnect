import jsPDF from 'jspdf';
import type { SportUnit } from '@shared/schema';

export function generateSportPDF(sport: SportUnit): void {
  const doc = new jsPDF();
  
  // NSW DoE branding colors
  const primaryBlue = [0, 102, 204] as const;
  const darkGray = [51, 51, 51] as const;
  const lightGray = [128, 128, 128] as const;
  
  let yPos = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  // Header - NSW DoE branding
  doc.setFillColor(...primaryBlue);
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('NSW School Sport Programs', margin, 20);
  
  yPos = 45;
  
  // Sport Title
  doc.setTextColor(...darkGray);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text(sport.name, margin, yPos);
  yPos += 10;
  
  // Stage Badge
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...lightGray);
  doc.text(sport.stage, margin, yPos);
  yPos += 15;
  
  // Description
  if (sport.description) {
    doc.setFontSize(11);
    doc.setTextColor(...darkGray);
    const descLines = doc.splitTextToSize(sport.description, contentWidth);
    doc.text(descLines, margin, yPos);
    yPos += (descLines.length * 6) + 10;
  }
  
  // Activity Cards URL
  if (sport.activityCardsUrl) {
    doc.setFontSize(10);
    doc.setTextColor(...primaryBlue);
    doc.textWithLink('Download Activity Cards', margin, yPos, { url: sport.activityCardsUrl });
    yPos += 15;
  }
  
  // Weekly Lesson Plans
  if (sport.weeks && sport.weeks.length > 0) {
    sport.weeks.forEach((week, index) => {
      // Check if we need a new page
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      
      // Week Header
      doc.setFillColor(240, 240, 240);
      doc.rect(margin, yPos - 5, contentWidth, 10, 'F');
      
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...darkGray);
      doc.text(`Week ${week.week}: ${week.focus}`, margin + 3, yPos + 2);
      yPos += 15;
      
      // Fast Start
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryBlue);
      doc.text('Fast Start (10 min)', margin, yPos);
      yPos += 6;
      
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...darkGray);
      const fastStartLines = doc.splitTextToSize(week.fastStart, contentWidth - 5);
      doc.text(fastStartLines, margin + 5, yPos);
      yPos += (fastStartLines.length * 5) + 5;
      
      // Skill Development
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryBlue);
      doc.text('Skill Development (20 min)', margin, yPos);
      yPos += 6;
      
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...darkGray);
      week.skillDevelopment.forEach((skill, i) => {
        const skillLines = doc.splitTextToSize(`${i + 1}. ${skill}`, contentWidth - 10);
        doc.text(skillLines, margin + 5, yPos);
        yPos += (skillLines.length * 5) + 2;
        
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
      });
      yPos += 3;
      
      // Modified Games
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryBlue);
      doc.text('Modified Games (30 min)', margin, yPos);
      yPos += 6;
      
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...darkGray);
      const gamesLines = doc.splitTextToSize(week.modifiedGames, contentWidth - 5);
      doc.text(gamesLines, margin + 5, yPos);
      yPos += (gamesLines.length * 5) + 5;
      
      // Reflection
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryBlue);
      doc.text('Reflection', margin, yPos);
      yPos += 6;
      
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...darkGray);
      const reflectionLines = doc.splitTextToSize(week.reflection, contentWidth - 5);
      doc.text(reflectionLines, margin + 5, yPos);
      yPos += (reflectionLines.length * 5) + 10;
      
      // Add spacing between weeks
      yPos += 5;
    });
  }
  
  // Footer on last page
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(...lightGray);
    doc.text(
      `NSW Department of Education - Sport Education Teaching Resource | Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  // Download the PDF
  doc.save(`${sport.slug}-lesson-plan.pdf`);
}
