'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const printBtn = document.getElementById('btn-print-cv');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
