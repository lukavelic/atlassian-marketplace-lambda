import { SQSEvent, SQSRecord } from 'aws-lambda';
import * as z from 'zod';
import axios from 'axios';

const MARKETPLACE_API_URL = "https://marketplace.atlassian.com/rest/2/addons/";

const axiosInstance = axios.create({ baseURL: MARKETPLACE_API_URL })

const PayloadCodec = z.object({
    addon: z.string()
});

type Payload = z.infer<typeof PayloadCodec>;

const ApiResponseCodec = z.object({
    summary: z.string()
});
export type ApiResponse = z.infer<typeof ApiResponseCodec>;

const parseRecord = (record: SQSRecord): Payload => {
    try {
        return PayloadCodec.parse(JSON.parse(record.body));
    } catch (e) {
        return { addon: "invalid" };
    }
}

export const lambdaHandler = async (event: SQSEvent): Promise<string[]> => {
    const relevantPayloads = event.Records
        .map(parseRecord)
        .filter(payload => payload.addon !== 'invalid');

    if (!relevantPayloads.length) {
        throw new Error('No valid records');
    }

    return Promise.all(relevantPayloads.map((payload) => getSummary(payload.addon)))
};

const getSummary = async (addonKey: string): Promise<string> => {
    try {
        const response = await axiosInstance.get(addonKey)
        const validatedResponse = ApiResponseCodec.parse(response.data);

        return validatedResponse.summary;
    } catch (error) {
        return "Unknown app summary"
    }
}