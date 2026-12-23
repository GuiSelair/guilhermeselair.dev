import { GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Tecnologies =
  | 'axios'
  | 'chakraui'
  | 'express'
  | 'firebase'
  | 'graphcms'
  | 'graphql'
  | 'javascript'
  | 'mongodb'
  | 'nextjs'
  | 'nodejs'
  | 'php'
  | 'prismic'
  | 'python'
  | 'reactjs'
  | 'reactnative'
  | 'redis'
  | 'stripe'
  | 'styledComponent'
  | 'typeorm'
  | 'typescript';

export type AboutQueryVariables = Exact<{ [key: string]: never; }>;


export type AboutQuery = { abouts: Array<{ id: string, profile: string, cvUrl: string, techs: Array<Tecnologies>, coursesSection: Array<{ id: string, name: string, educationalCompany: string, conclusion: string }>, experiencesSection: Array<{ id: string, office: string, hasCompany: boolean, company: string | null, description: string | null, duration: string }>, educationSection: Array<{ id: string, name: string, level: string, educationalCompany: string }> }> };

export type DemoQueryVariables = Exact<{
  slug: string;
}>;


export type DemoQuery = { project: { slug: string, name: string, websiteUrl: string | null, hasDemo: boolean | null, description: string, cover: { thumbnailToSEO: string } } | null };

export type ProjectsWithDemoQueryVariables = Exact<{ [key: string]: never; }>;


export type ProjectsWithDemoQuery = { projects: Array<{ slug: string }> };

export type ProjectQueryVariables = Exact<{
  slug: string;
}>;


export type ProjectQuery = { project: { slug: string, name: string, description: string, techs: Array<Tecnologies>, githubUrl: string | null, websiteUrl: string | null, hasDemo: boolean | null, cover: { url: string, id: string, thumbnailToSEO: string }, gallery: Array<{ url: string, id: string }> } | null };

export type ProjectsQueryVariables = Exact<{ [key: string]: never; }>;


export type ProjectsQuery = { projects: Array<{ name: string, slug: string, type: string | null, techs: Array<Tecnologies>, isHighlight: boolean | null, cover: { url: string } }> };

export type SlugsOfProjectsQueryVariables = Exact<{ [key: string]: never; }>;


export type SlugsOfProjectsQuery = { projects: Array<{ slug: string }> };


export const AboutDocument = gql`
    query About {
  abouts {
    id
    profile
    cvUrl
    techs
    coursesSection {
      ... on Course {
        id
        name
        educationalCompany
        conclusion
      }
    }
    experiencesSection {
      ... on Experience {
        id
        office
        hasCompany
        company
        description
        duration
      }
    }
    educationSection {
      ... on Education {
        id
        name
        level
        educationalCompany
      }
    }
  }
}
    `;
export const DemoDocument = gql`
    query Demo($slug: String!) {
  project(where: {slug: $slug}) {
    slug
    name
    websiteUrl
    hasDemo
    cover {
      thumbnailToSEO: url(
        transformation: {image: {resize: {width: 800, height: 600, fit: clip}}}
      )
    }
    description
  }
}
    `;
export const ProjectsWithDemoDocument = gql`
    query ProjectsWithDemo {
  projects(where: {hasDemo: true, websiteUrl_not: ""}) {
    slug
  }
}
    `;
export const ProjectDocument = gql`
    query Project($slug: String!) {
  project(where: {slug: $slug}) {
    slug
    name
    description
    cover {
      thumbnailToSEO: url(
        transformation: {image: {resize: {width: 800, height: 600, fit: clip}}}
      )
      url
      id
    }
    gallery {
      url
      id
    }
    techs
    githubUrl
    websiteUrl
    hasDemo
  }
}
    `;
export const ProjectsDocument = gql`
    query Projects {
  projects(orderBy: position_ASC) {
    name
    slug
    type
    techs
    isHighlight
    cover {
      url
    }
  }
}
    `;
export const SlugsOfProjectsDocument = gql`
    query SlugsOfProjects {
  projects {
    slug
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    About(variables?: AboutQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AboutQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AboutQuery>({ document: AboutDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'About', 'query', variables);
    },
    Demo(variables: DemoQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DemoQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DemoQuery>({ document: DemoDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Demo', 'query', variables);
    },
    ProjectsWithDemo(variables?: ProjectsWithDemoQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProjectsWithDemoQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProjectsWithDemoQuery>({ document: ProjectsWithDemoDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ProjectsWithDemo', 'query', variables);
    },
    Project(variables: ProjectQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProjectQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProjectQuery>({ document: ProjectDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Project', 'query', variables);
    },
    Projects(variables?: ProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ProjectsQuery>({ document: ProjectsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Projects', 'query', variables);
    },
    SlugsOfProjects(variables?: SlugsOfProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SlugsOfProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SlugsOfProjectsQuery>({ document: SlugsOfProjectsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SlugsOfProjects', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;