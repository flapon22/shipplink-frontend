/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** TagName */
export enum TagName {
  Express = "express",
  Standard = "standard",
  Fragile = "fragile",
  Heavy = "heavy",
  International = "international",
  Domestic = "domestic",
  Perishable = "perishable",
  Return = "return",
  Documents = "documents",
  Electronics = "electronics",
}

/** ShipmentStatus */
export enum ShipmentStatus {
  Placed = "placed",
  InTransit = "in_transit",
  OutForDelivery = "out_for_delivery",
  Delivered = "delivered",
  Cancelled = "cancelled",
}

/** Body_add_rating */
export interface BodyAddRating {
  /**
   * Rating
   * @min 1
   * @max 5
   */
  rating: number;
  /**
   * Comment
   * @maxLength 500
   */
  comment: string;
}

/** Body_login_delivery_partner */
export interface BodyLoginDeliveryPartner {
  /** Grant Type */
  grant_type?: string | null;
  /** Username */
  username: string;
  /** Password */
  password: string;
  /**
   * Scope
   * @default ""
   */
  scope?: string;
  /** Client Id */
  client_id?: string | null;
  /** Client Secret */
  client_secret?: string | null;
}

/** Body_login_seller */
export interface BodyLoginSeller {
  /** Grant Type */
  grant_type?: string | null;
  /** Username */
  username: string;
  /** Password */
  password: string;
  /**
   * Scope
   * @default ""
   */
  scope?: string;
  /** Client Id */
  client_id?: string | null;
  /** Client Secret */
  client_secret?: string | null;
}

/** Body_verify_partner_password_change */
export interface BodyVerifyPartnerPasswordChange {
  /** Password */
  password: string;
}

/** Body_verify_password_change */
export interface BodyVerifyPasswordChange {
  /** Password */
  password: string;
}

/** DeliveryPartnerCreateSchema */
export interface DeliveryPartnerCreateSchema {
  /**
   * Name
   * Name of the DeliveryPartner
   * @minLength 2
   * @maxLength 50
   */
  name: string;
  /**
   * Email
   * Email address of the DeliveryPartner
   * @format email
   */
  email: string;
  /** Max Handling Capacity */
  max_handling_capacity: number;
  /** Serviceable Zip Codes */
  serviceable_zip_codes: number[];
  /**
   * Password
   * Password for the DeliveryPartner account
   * @minLength 4
   */
  password: string;
}

/** DeliveryPartnerResponseSchema */
export interface DeliveryPartnerResponseSchema {
  /**
   * Name
   * Name of the DeliveryPartner
   * @minLength 2
   * @maxLength 50
   */
  name: string;
  /**
   * Email
   * Email address of the DeliveryPartner
   * @format email
   */
  email: string;
  /** Max Handling Capacity */
  max_handling_capacity: number;
}

/** DeliveryPartnerUpdateSchema */
export interface DeliveryPartnerUpdateSchema {
  /**
   * Serviceable Zip Codes
   * List of serviceable zip codes
   */
  serviceable_zip_codes?: number[] | null;
  /**
   * Max Handling Capacity
   * Maximum handling capacity of the DeliveryPartner
   */
  max_handling_capacity?: number | null;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** SellerCreateSchema */
export interface SellerCreateSchema {
  /**
   * Name
   * Name of the seller
   * @minLength 2
   * @maxLength 50
   */
  name: string;
  /**
   * Email
   * Email address of the seller
   * @format email
   */
  email: string;
  /**
   * Zip Code
   * Zip code of the seller's address
   */
  zip_code?: number | null;
  /**
   * Password
   * Password for the seller account
   * @minLength 4
   */
  password: string;
}

/** SellerResponseSchema */
export interface SellerResponseSchema {
  /**
   * Name
   * Name of the seller
   * @minLength 2
   * @maxLength 50
   */
  name: string;
  /**
   * Email
   * Email address of the seller
   * @format email
   */
  email: string;
  /**
   * Zip Code
   * Zip code of the seller's address
   */
  zip_code?: number | null;
}

/** ShipmentCreate */
export interface ShipmentCreate {
  /**
   * Content
   * Content of the shipment
   * @minLength 2
   * @maxLength 30
   */
  content: string;
  /**
   * Weight
   * Weight of the shipment in kilograms (kg)
   * @min 1
   * @exclusiveMax 10
   */
  weight: number;
  /**
   * Destination
   * Destination zipcode, if not provided will be sent off to a random location
   */
  destination?: number | null;
  /**
   * Client Contact Email
   * @format email
   */
  client_contact_email: string;
  /**
   * Client Contact Phone
   * Phone number of the client
   */
  client_contact_phone?: string | null;
}

/** ShipmentEvent */
export interface ShipmentEvent {
  /**
   * Id
   * @format uuid
   */
  id: string;
  /** Location */
  location: number;
  status: ShipmentStatus;
  /** Description */
  description?: string | null;
  /**
   * Shipment Id
   * @format uuid
   */
  shipment_id: string;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
}

/** ShipmentRead */
export interface ShipmentRead {
  /**
   * Content
   * Content of the shipment
   * @minLength 2
   * @maxLength 30
   */
  content: string;
  /**
   * Weight
   * Weight of the shipment in kilograms (kg)
   * @min 1
   * @exclusiveMax 10
   */
  weight: number;
  /**
   * Destination
   * Destination zipcode, if not provided will be sent off to a random location
   */
  destination?: number | null;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /** Timeline */
  timeline: ShipmentEvent[];
  /**
   * Estimated Delivery
   * @format date-time
   */
  estimated_delivery: string;
  /** Tags */
  tags: TagRead[];
}

/** ShipmentUpdate */
export interface ShipmentUpdate {
  /** Location */
  location?: number | null;
  status?: ShipmentStatus | null;
  /**
   * Verification Code
   * Verification code sent to client via SMS
   */
  verification_code?: string | null;
  /** Description */
  description?: string | null;
  /** Estimated Delivery */
  estimated_delivery?: string | null;
}

/** TagRead */
export interface TagRead {
  /** Name */
  name: string;
  /**
   * Instruction
   * Instruction for the tag
   */
  instruction?: string | null;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Shipment Management
 * @version 1.0.0
 *
 * API for managing shipments, including creation, retrieval, updating, and deletion of shipment
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  shipment = {
    /**
     * No description
     *
     * @tags shipment
     * @name GetShipment
     * @summary Get Shipment
     * @request GET:/shipment/
     * @secure
     */
    getShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name SubmitShipment
     * @summary Submit Shipment
     * @request POST:/shipment/
     * @secure
     */
    submitShipment: (data: ShipmentCreate, params: RequestParams = {}) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name UpdateShipment
     * @summary Update Shipment
     * @request PATCH:/shipment/
     * @secure
     */
    updateShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
      },
      data: ShipmentUpdate,
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name GetShipmentsByTag
     * @summary Get Shipments By Tag
     * @request GET:/shipment/tagged
     */
    getShipmentsByTag: (
      query: {
        tag_name: TagName;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead[], HTTPValidationError>({
        path: `/shipment/tagged`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name AddTagToShipment
     * @summary Add Tag To Shipment
     * @request GET:/shipment/tag
     */
    addTagToShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
        tag_name: TagName;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/tag`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name RemoveTagToShipment
     * @summary Remove Tag To Shipment
     * @request DELETE:/shipment/tag
     */
    removeTagToShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
        tag_name: TagName;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/tag`,
        method: "DELETE",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name TrackShipment
     * @summary Track Shipment
     * @request GET:/shipment/track
     */
    trackShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/track`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name DeleteShipment
     * @summary Delete Shipment
     * @request GET:/shipment/cancel
     * @secure
     */
    deleteShipment: (
      query: {
        /**
         * Id
         * @format uuid
         */
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ShipmentRead, HTTPValidationError>({
        path: `/shipment/cancel`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name AddRatingForm
     * @summary Add Rating Form
     * @request GET:/shipment/review
     */
    addRatingForm: (
      query: {
        /** Token */
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/shipment/review`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags shipment
     * @name AddRating
     * @summary Add Rating
     * @request POST:/shipment/review
     */
    addRating: (
      query: {
        /** Token */
        token: string;
      },
      data: BodyAddRating,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/shipment/review`,
        method: "POST",
        query: query,
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),
  };
  seller = {
    /**
     * No description
     *
     * @tags Seller
     * @name RegisterSeller
     * @summary Register Seller
     * @request POST:/seller/signup
     */
    registerSeller: (data: SellerCreateSchema, params: RequestParams = {}) =>
      this.request<SellerResponseSchema, HTTPValidationError>({
        path: `/seller/signup`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name LoginSeller
     * @summary Login Seller
     * @request POST:/seller/token
     */
    loginSeller: (data: BodyLoginSeller, params: RequestParams = {}) =>
      this.request<any, HTTPValidationError>({
        path: `/seller/token`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name VerifySellerEmail
     * @summary Verify Seller Email
     * @request GET:/seller/verify
     */
    verifySellerEmail: (
      query: {
        /** Token */
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/seller/verify`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name ResetSellerPassword
     * @summary Reset Seller Password
     * @request GET:/seller/reset_password
     */
    resetSellerPassword: (
      query: {
        /**
         * Email
         * @format email
         */
        email: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/seller/reset_password`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name ResetPasswordForm
     * @summary Reset Password Form
     * @request GET:/seller/reset_password_form
     */
    resetPasswordForm: (
      query: {
        /** Token */
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/seller/reset_password_form`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name GetSeller
     * @summary Get Seller
     * @request GET:/seller/me
     * @secure
     */
    getSeller: (params: RequestParams = {}) =>
      this.request<SellerResponseSchema, any>({
        path: `/seller/me`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name GetSellerShipments
     * @summary Get Seller Shipments
     * @request POST:/seller/get_shipments
     * @secure
     */
    getSellerShipments: (params: RequestParams = {}) =>
      this.request<ShipmentRead[], any>({
        path: `/seller/get_shipments`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name VerifyPasswordChange
     * @summary Verify Password Change
     * @request POST:/seller/change_password
     */
    verifyPasswordChange: (
      query: {
        /** Token */
        token: string;
      },
      data: BodyVerifyPasswordChange,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/seller/change_password`,
        method: "POST",
        query: query,
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Seller
     * @name LogoutSeller
     * @summary Logout Seller
     * @request POST:/seller/logout
     * @secure
     */
    logoutSeller: (params: RequestParams = {}) =>
      this.request<any, any>({
        path: `/seller/logout`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  partner = {
    /**
     * No description
     *
     * @tags Delivery Partner
     * @name RegisterDeliveryPartner
     * @summary Register Delivery Partner
     * @request POST:/partner/signup
     */
    registerDeliveryPartner: (
      data: DeliveryPartnerCreateSchema,
      params: RequestParams = {},
    ) =>
      this.request<DeliveryPartnerResponseSchema, HTTPValidationError>({
        path: `/partner/signup`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name LoginDeliveryPartner
     * @summary Login Delivery Partner
     * @request POST:/partner/token
     */
    loginDeliveryPartner: (
      data: BodyLoginDeliveryPartner,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/partner/token`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name VerifyDeliveryPartnerEmail
     * @summary Verify Delivery Partner Email
     * @request GET:/partner/verify
     */
    verifyDeliveryPartnerEmail: (
      query: {
        /** Token */
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/partner/verify`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name ResetPartnerPassword
     * @summary Reset Partner Password
     * @request GET:/partner/reset_password
     */
    resetPartnerPassword: (
      query: {
        /**
         * Email
         * @format email
         */
        email: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/partner/reset_password`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name ResetPartnerPasswordForm
     * @summary Reset Partner Password Form
     * @request GET:/partner/reset_password_form
     */
    resetPartnerPasswordForm: (
      query: {
        /** Token */
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/partner/reset_password_form`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name GetPartner
     * @summary Get Partner
     * @request GET:/partner/me
     * @secure
     */
    getPartner: (params: RequestParams = {}) =>
      this.request<DeliveryPartnerResponseSchema, any>({
        path: `/partner/me`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name GetPartnerShipments
     * @summary Get Partner Shipments
     * @request POST:/partner/get_shipments
     * @secure
     */
    getPartnerShipments: (params: RequestParams = {}) =>
      this.request<ShipmentRead[], any>({
        path: `/partner/get_shipments`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name VerifyPartnerPasswordChange
     * @summary Verify Partner Password Change
     * @request POST:/partner/change_password
     */
    verifyPartnerPasswordChange: (
      query: {
        /** Token */
        token: string;
      },
      data: BodyVerifyPartnerPasswordChange,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/partner/change_password`,
        method: "POST",
        query: query,
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name UpdateDeliveryPartner
     * @summary Update Delivery Partner
     * @request POST:/partner/update
     * @secure
     */
    updateDeliveryPartner: (
      data: DeliveryPartnerUpdateSchema,
      params: RequestParams = {},
    ) =>
      this.request<DeliveryPartnerResponseSchema, HTTPValidationError>({
        path: `/partner/update`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Delivery Partner
     * @name LogoutDeliveryPartner
     * @summary Logout Delivery Partner
     * @request POST:/partner/logout
     * @secure
     */
    logoutDeliveryPartner: (params: RequestParams = {}) =>
      this.request<any, any>({
        path: `/partner/logout`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
}
