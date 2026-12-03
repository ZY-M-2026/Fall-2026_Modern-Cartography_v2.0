import {readData} from './json-data.js?v=20261203-course';const data=await readData('./data/operations.json');export const busLines=data.busLines,metroLines=data.metroLines;
