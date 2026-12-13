import { Navigate, useParams } from 'react-router-dom';
import ProjectPage from '../pages/projects/ProjectPage';
import { getProjectPageConfig } from '../pages/projects/projectPageConfig';

function GamePageRouter() {
  const { gameId, pageSlug = '' } = useParams<{ gameId: string; pageSlug: string }>();
  const config = getProjectPageConfig(gameId);

  if (!config) return <div>This page is currently in development.</div>;

  const subPage = config.subPages?.find((page) => page.key === pageSlug);
  if (pageSlug && !subPage) return <Navigate to={`/games/${config.id}`} replace />;

  // The key gives each page fresh sidebar and scroll state
  return <ProjectPage key={`${config.id}/${pageSlug}`} config={config} subPage={subPage} />;
}

export default GamePageRouter;
