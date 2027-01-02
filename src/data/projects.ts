export type Project = {
    id: string;
    title: string;  
    description: string;
    brief: string[];
    response: string[];
    services: string[];
    hero: string;
    banner: string;
    assetPath: string;
    gallery: ProjectGalleryItem[][];
}

export type ProjectGalleryItem = {
    src: string;
    alt: string;
    description: string;
}

import anomalous from './projects/anomalous/anomalous.json';
import enstro from './projects/enstro/enstro.json';
import here from './projects/here/here.json';
import anex from './projects/anex/anex.json';
import control from './projects/control/control.json';
import grimshaw from './projects/grimshaw/grimshaw.json';
import century from './projects/century/century.json';

const projectFiles: Project[] = [
    anomalous,
    enstro,
    here,
    anex,
    control,
    grimshaw,
    century,
];

export function loadProjects(projectModules: Project[] = projectFiles): Project[] {
    return projectModules;
}

export const projects: Project[] = loadProjects();

export function getProjects(): Project[] {
    return projects;
}

export default projects;