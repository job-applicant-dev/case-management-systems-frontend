import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL, SAVE_CASE_DETAILS } from '../../app.constants';

@Injectable({
  providedIn: 'root'
})
export class CaseService {
  
  constructor(private http:HttpClient) { }

  createCaseDetails(caseDetails: object): Observable<any>
  {
    return this.http.post(
      `${API_URL}/${SAVE_CASE_DETAILS}`
        , caseDetails);
  }
}
