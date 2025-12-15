import { http, HttpResponse } from 'msw'
import { ApiResponse } from '../app';

const MARKETPLACE_API_URL = "https://marketplace.atlassian.com/rest/2/addons/";

const marketplace = (path: string): string => {
    return new URL(path, MARKETPLACE_API_URL).href
}

export const handlers = [
    http.get(marketplace("com.adaptavist.cloud.search"), () => {
        return HttpResponse.json<ApiResponse>({
            summary: "Search less. Find more. Enhanced Search makes finding issues in Jira easier, faster and more precise with Enhanced JQL Functions",
        })
    }),
    http.get(marketplace("jql-extensions"), () => {
        return HttpResponse.json<ApiResponse>({
            summary: "Organize your issues easily. Major features include advanced searching for attachments, subtasks, comments, versions and links. All keywords can be used in advanced search with autocompletion and saved as filters. No scripting is required."
        })
    }),
]