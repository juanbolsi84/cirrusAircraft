import fs from 'fs';
import csv from 'csv-parser';

export async function readAircraftSpecs(filePath, modelName) {
  return new Promise((resolve, reject) => {
    const specs = {};
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        if (row.MODEL === modelName) {
          // copy all columns except Model
          Object.keys(row).forEach((key) => {
            if (key !== 'MODEL') {
              specs[key] = row[key];
            }
          });
        }
      })
      .on('end', () => resolve(specs))
      .on('error', reject);
  });
}
