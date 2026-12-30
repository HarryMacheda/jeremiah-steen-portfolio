import { Box, Grid, Link, Stack, Typography, useMediaQuery } from "@mui/material"
import data from '../../data/projects.json';
import type { Project } from "../../data/projects";
import theme from "../../styles/theme";
import { ASSET_ROUTE, HOME_GRID_GAP, HOME_GRID_GAP_MOBILE, HOME_GRID_ITEM_GAP } from "../../styles/constants";;

export const Component = () => {
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (<>
        <Grid container spacing={isMobile ? HOME_GRID_GAP_MOBILE : HOME_GRID_GAP}>
            {(data as Project[]).map((project: Project) => (
                <Grid key={project.id} size={isMobile ? 12 : 6}>
                    <ProjectPanel project={project} />
                </Grid>
            ))}
        </Grid>
        </>
    )
}

const ProjectPanel: React.FC<{ project: Project }> = ({ project }) => {
    return (
        <Link href={`${project.id}`} aria-label={`View project ${project.title}`} sx={{ textDecoration: 'none', color: 'inherit' }}>
            <Box>
                <Stack spacing={HOME_GRID_ITEM_GAP}>
                    <Box 
                        component="img" 
                        src={ASSET_ROUTE + project.id + "/" + project.hero} 
                        alt={project.title} 
                        width="100%" 
                        sx={{borderRadius: "10px"}}
                    />
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            width: '100%',
                        }}
                    >
                        <Typography
                            variant="lh1"
                            sx={{ textAlign: 'left', flexShrink: 0, width: '50%' }}
                        >
                            {project.title}
                        </Typography>

                        <Box sx={{ width: '50%', display: 'flex', justifyContent: 'flex-end' }}>
                            <Typography
                                variant="lsh"
                                sx={{
                                    width: '100%',
                                    textAlign: 'right',
                                }}
                            >
                                {project.services.join(' | ')}
                            </Typography>
                        </Box>
                    </Box>
                </Stack>
            </Box>
        </Link>
    )
}

export default Component