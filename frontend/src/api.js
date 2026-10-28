const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
let accessToken = sessionStorage.getItem('innovia_access') || ''
let refreshToken = sessionStorage.getItem('innovia_refresh') || ''
export function setTokens(access, refresh) { accessToken=access||''; refreshToken=refresh||''; accessToken?sessionStorage.setItem('innovia_access',accessToken):sessionStorage.removeItem('innovia_access'); refreshToken?sessionStorage.setItem('innovia_refresh',refreshToken):sessionStorage.removeItem('innovia_refresh') }
export function clearTokens(){setTokens('','')}
async function request(path, options={}) {
  const headers={...(options.headers||{})}
  if (accessToken) headers.Authorization=`Bearer ${accessToken}`
  if (options.body && !headers['Content-Type']) headers['Content-Type']='application/json'
  let response=await fetch(`${API}${path}`,{...options,headers})
  if(response.status===401 && refreshToken && !path.includes('/auth/token')) {
    const rr=await fetch(`${API}/auth/token/refresh/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refresh:refreshToken})})
    if(rr.ok){const tokens=await rr.json();setTokens(tokens.access,tokens.refresh||refreshToken);headers.Authorization=`Bearer ${tokens.access}`;response=await fetch(`${API}${path}`,{...options,headers})}
  }
  if(!response.ok){let detail='Requête refusée';try{const data=await response.json();detail=data.detail||JSON.stringify(data)}catch{};throw new Error(detail)}
  if(response.status===204)return null
  return response.json()
}
export async function login(username,password){const data=await request('/auth/token/',{method:'POST',body:JSON.stringify({username,password})});setTokens(data.access,data.refresh);return getMe()}
export async function getMe(){return request('/auth/me/')}
export async function register(data){return request('/auth/register/',{method:'POST',body:JSON.stringify(data)})}
export async function getProjects(){const data=await request('/projects/');return Array.isArray(data)?data:(data.results||[])}
export async function createProject(project){return request('/projects/',{method:'POST',body:JSON.stringify(project)})}
export async function getEvaluations(){const data=await request('/evaluations/');return Array.isArray(data)?data:(data.results||[])}
export async function getAppointments(){const data=await request('/appointments/');return Array.isArray(data)?data:(data.results||[])}
export async function createEvaluation(evaluation) {
  return request('/evaluations/', {
    method: 'POST',
    body: JSON.stringify(evaluation),
  });
}
export async function assignMentor(projectId, mentorId) {
  return request(`/projects/${projectId}/`, {
    method: 'PATCH',
    body: JSON.stringify({ mentor: mentorId }),
  });
}

export async function getMentors() {
  const data = await request('/mentors/');
  return Array.isArray(data) ? data : (data.results || []);
}

