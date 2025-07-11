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
class RegisterController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/register",
     *      name          = "register",
     *      methods       = {"GET"}
     * )
     */
    public function register(Request $request)
    {
        return $this->renderJUMBO('pages/login/register.html.twig');
    }
}
