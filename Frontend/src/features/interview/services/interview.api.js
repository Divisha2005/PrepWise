import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
})


/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {

    try {
       const formData = new FormData()

formData.append('jobDescription', jobDescription)
formData.append('selfDescription', selfDescription)

if (resumeFile) {
  formData.append('resume', resumeFile)
}

const response  = await api.post('/api/interview', formData)

        return response.data
    } catch (error) {
        console.error("Generate interview report error:", error?.response?.data || error.message)
        throw error
    }

}


/**
 * @description Service to get interview report by interviewId.
 */
export const getInterviewReportById = async (interviewId) => {
    try {
        const response = await api.get(`/api/interview/report/${interviewId}`)
        return response.data
    } catch (error) {
        console.error("Get interview report error:", error?.response?.data || error.message)
        throw error
    }
}


/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    try {
        const response = await api.get("/api/interview/")
        return response.data
    } catch (error) {
        console.error("Get all interview reports error:", error?.response?.data || error.message)
        throw error
    }
}


/**
 * @description Service to generate resume pdf based on user self description, resume content and job description.
 */
export const generateResumePdf = async ({ interviewReportId }) => {
    try {
        const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
            responseType: "blob"
        })
        return response.data
    } catch (error) {
        console.error("Generate resume PDF error:", error?.response?.data || error.message)
        throw error
    }
}
