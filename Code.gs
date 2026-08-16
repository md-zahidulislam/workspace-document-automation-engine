/**
 * @file Google Workspace Automation Tool
 * @description Advanced multi-tenant document generation engine with dynamic naming templates, 
 * adaptive access control structures, and spreadsheet-driven workflow execution.
 * @author Md Zahidul Islam <https://github.com/md-zahidulislam>
 * @version 1.1.0
 * @license MIT
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Workspace Automation')
    .addItem('Launch Control Panel', 'openControlPanel')
    .addToUi();
}

function openControlPanel() {
  const html = HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Enterprise Document Engine')
    .setWidth(450)
    .setHeight(750);
  SpreadsheetApp.getUi().showSidebar(html);
}

/**
 * Orchestrates document generation matrix from UI payload configuration matrix.
 * @param {Object} config UI Form mapping layout metadata rules.
 * @return {string} Status processing summary response message.
 */
function startAutomationProcess(config) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(config.tabName);
  
  if (!sheet) {
    throw new Error(`Execution halted: Target Worksheet metadata matrix [${config.tabName}] unreachable.`);
  }
  
  const lastRow = sheet.getLastRow();
  const startRow = parseInt(config.startRow, 10);
  const targetCol = parseInt(config.targetCol, 10);
  
  if (lastRow < startRow) {
    throw new Error("Pipeline termination: Specified array subset does not contain queryable indices.");
  }
  
  let templateId = config.templateUrl;
  if (templateId.includes("/d/")) {
    templateId = templateId.split("/d/")[1].split("/")[0];
  }
  
  let templateFile;
  try {
    templateFile = DriveApp.getFileById(templateId);
  } catch(err) {
    throw new Error(`Drive Interceptor Error: Target template node structural link failure. Verify permissions.`);
  }
  
  let successCount = 0;
  let skippedCount = 0;
  
  for (let i = startRow; i <= lastRow; i++) {
    const existingTargetValue = sheet.getRange(i, targetCol).getValue();
    
    if (config.writeMode === "SKIP" && existingTargetValue !== "") {
      skippedCount++;
      continue;
    }
    
    let filename = config.nameTemplate;
    filename = filename.replace(/{F1}/g, config.fixedName1.trim())
                       .replace(/{F2}/g, config.fixedName2.trim());
    
    const colMatches = filename.match(/{C\d+}/g);
    let hasValidColumnData = false;
    
    if (colMatches) {
      for (let m = 0; m < colMatches.length; m++) {
        const tag = colMatches[m];
        const colNum = parseInt(tag.replace(/[^\d]/g, ''), 10);
        const cellValue = String(sheet.getRange(i, colNum).getValue()).trim();
        
        if (cellValue !== "") {
          hasValidColumnData = true;
        }
        filename = filename.replace(new RegExp(tag, 'g'), cellValue);
      }
    }
    
    filename = filename.replace(/__+/g, '_').replace(/^_+|_+$/g, '').trim();
    if (!filename) filename = `Automated_Output_Row_${i}`;
    
    try {
      const copiedFile = templateFile.makeCopy(filename);
      
      if (config.accessScope === "ANYONE") {
        const permission = config.accessType === "EDIT" ? DriveApp.Permission.EDIT : DriveApp.Permission.VIEW;
        copiedFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, permission);
      } else if (config.accessScope === "SPECIFIC") {
        copiedFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.EDIT);
        const emails = config.emailList.split(',').map(e => e.trim()).filter(e => e);
        
        emails.forEach(email => {
          if (config.accessType === "EDIT") {
            copiedFile.addEditor(email);
          } else {
            copiedFile.addViewer(email);
          }
        });
      }
      
      copiedFile.getUrl();
      sheet.getRange(i, targetCol).setValue(copiedFile.getUrl());
      successCount++;
    } catch(e) {
      Logger.log(`Batch mutation tracking interruption at Index ${i}: ${e.message}`);
    }
  }
  
  let report = `${successCount} documents compiled flawlessly.`;
  if (config.writeMode === "SKIP" && skippedCount > 0) {
    report += ` (${skippedCount} indices preserved by conflict handling policy rules).`;
  }
  return report;
}
