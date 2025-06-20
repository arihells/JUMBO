<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class HomeController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/",
     *      name          = "home",
     *      methods       = {"GET"}
     * )
     */
    public function homePage(Request $request)
    {
        return $this->renderJUMBO('pages/home.html.twig');
    }
}
