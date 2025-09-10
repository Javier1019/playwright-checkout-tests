import * as fs from 'fs';
import * as path from 'path';

export interface UserData {
  username: string;
  password: string;
  userType: string;
  expectedResult: string;
}

export class CSVReader {
  static async readUsersFromCSV(filePath: string): Promise<UserData[]> {
    const csvPath = path.resolve(filePath);
    const csvContent = fs.readFileSync(csvPath, 'utf-8');
    const lines = csvContent.split('\n').filter(line => line.trim());
    
    // Skip header row
    const dataLines = lines.slice(1);
    
    return dataLines.map(line => {
      const [username, password, userType, expectedResult] = line.split(',');
      return {
        username: username.trim(),
        password: password.trim(),
        userType: userType.trim(),
        expectedResult: expectedResult.trim()
      };
    });
  }

  static async getValidUsers(): Promise<UserData[]> {
    const users = await this.readUsersFromCSV('./test-data/users.csv');
    return users.filter(user => user.expectedResult === 'success');
  }

  static async getInvalidUsers(): Promise<UserData[]> {
    const users = await this.readUsersFromCSV('./test-data/users.csv');
    return users.filter(user => user.expectedResult !== 'success');
  }
}
